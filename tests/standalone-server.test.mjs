import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const projectRoot = path.resolve(import.meta.dirname, "..");

async function waitForServer(url, child, diagnostics) {
  for (let attempt = 0; attempt < 80; attempt += 1) {
    if (child.exitCode !== null) {
      throw new Error(`Standalone server exited early.\n${diagnostics()}`);
    }
    try {
      const response = await fetch(`${url}/api/health`);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  throw new Error(`Standalone server did not become ready.\n${diagnostics()}`);
}

function request(url, pathname, options = {}, cookie = "") {
  const headers = new Headers(options.headers);
  headers.set("origin", url);
  if (cookie) headers.set("cookie", cookie);
  return fetch(`${url}${pathname}`, {
    ...options,
    headers,
    redirect: "manual",
  });
}

function sessionCookie(response) {
  return response.headers.get("set-cookie")?.split(";")[0] ?? "";
}

test("standalone account, forced password change, progress and logout", async () => {
  const dataDir = await mkdtemp(path.join(os.tmpdir(), "utar-server-test-"));
  const port = 43817;
  const url = `http://127.0.0.1:${port}`;
  let output = "";
  const child = spawn(process.execPath, ["standalone/server.mjs"], {
    cwd: projectRoot,
    env: {
      ...process.env,
      PORT: String(port),
      HOST: "127.0.0.1",
      PUBLIC_DIR: path.join(projectRoot, "standalone-dist/public"),
      DATA_DIR: dataDir,
      ACCOUNT_USERNAME: "qa-student",
      INITIAL_PASSWORD: "InitialPass123",
      SESSION_SECRET: "qa-only-session-secret-0123456789abcdef",
      COOKIE_SECURE: "false",
    },
    stdio: ["ignore", "pipe", "pipe"],
  });
  child.stdout.on("data", (chunk) => {
    output += chunk;
  });
  child.stderr.on("data", (chunk) => {
    output += chunk;
  });

  try {
    await waitForServer(url, child, () => output);

    const health = await request(url, "/api/health");
    assert.equal(health.status, 200);
    assert.deepEqual(await health.json(), {
      ok: true,
      service: "utar-english-graduation",
      version: "2.0.0",
      courses: 36,
      chapters: 324,
    });

    const anonymous = await request(url, "/api/session");
    assert.deepEqual(await anonymous.json(), {
      authenticated: false,
      forcePasswordChange: false,
    });

    const wrongLogin = await request(url, "/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "qa-student",
        password: "wrong-password",
      }),
    });
    assert.equal(wrongLogin.status, 401);

    const firstLogin = await request(url, "/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "qa-student",
        password: "InitialPass123",
      }),
    });
    assert.equal(firstLogin.status, 200);
    assert.deepEqual(await firstLogin.json(), {
      ok: true,
      forcePasswordChange: true,
    });
    let cookie = sessionCookie(firstLogin);
    assert.match(cookie, /^utar_grad_session=/);

    const forcedSession = await request(url, "/api/session", {}, cookie);
    assert.deepEqual(await forcedSession.json(), {
      authenticated: true,
      forcePasswordChange: true,
      username: "qa-student",
    });

    const blockedProgress = await request(
      url,
      "/api/progress",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          itemId: "discourse:chapter-1",
          completed: true,
          score: 100,
        }),
      },
      cookie,
    );
    assert.equal(blockedProgress.status, 403);

    const weakPassword = await request(
      url,
      "/api/change-password",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          password: "short",
          confirmation: "short",
        }),
      },
      cookie,
    );
    assert.equal(weakPassword.status, 400);

    const changedPassword = await request(
      url,
      "/api/change-password",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          password: "GraduateReady2026",
          confirmation: "GraduateReady2026",
        }),
      },
      cookie,
    );
    assert.equal(changedPassword.status, 200);
    cookie = sessionCookie(changedPassword);

    const savedProgress = await request(
      url,
      "/api/progress",
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          itemId: "discourse:chapter-1",
          completed: true,
          score: 100,
        }),
      },
      cookie,
    );
    assert.equal(savedProgress.status, 200);

    const progress = await request(url, "/api/progress", {}, cookie);
    const progressPayload = await progress.json();
    assert.equal(progress.status, 200);
    assert.equal(progressPayload.progress.length, 1);
    assert.equal(progressPayload.progress[0].completed, true);
    assert.equal(progressPayload.progress[0].score, 100);

    const logout = await request(
      url,
      "/api/logout",
      { method: "POST" },
      cookie,
    );
    assert.equal(logout.status, 303);

    const oldPassword = await request(url, "/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "qa-student",
        password: "InitialPass123",
      }),
    });
    assert.equal(oldPassword.status, 401);

    const newPassword = await request(url, "/api/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        username: "qa-student",
        password: "GraduateReady2026",
      }),
    });
    assert.equal(newPassword.status, 200);
    assert.deepEqual(await newPassword.json(), {
      ok: true,
      forcePasswordChange: false,
    });
  } finally {
    child.kill("SIGTERM");
    await rm(dataDir, { recursive: true, force: true });
  }
});
