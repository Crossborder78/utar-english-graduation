import {
  createHmac,
  pbkdf2Sync,
  randomBytes,
  timingSafeEqual,
} from "node:crypto";
import { createReadStream, existsSync } from "node:fs";
import { mkdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT || 3017);
const host = process.env.HOST || "127.0.0.1";
const publicDir = path.resolve(process.env.PUBLIC_DIR || path.join(here, "public"));
const dataDir = path.resolve(process.env.DATA_DIR || path.join(here, "runtime-data"));
const stateFile = path.join(dataDir, "state.json");
const accountUsername = process.env.ACCOUNT_USERNAME || "";
const initialPassword = process.env.INITIAL_PASSWORD || "";
const sessionSecret = process.env.SESSION_SECRET || "";
const cookieSecure = process.env.COOKIE_SECURE !== "false";
const sessionSeconds = 60 * 60 * 24 * 30;
const iterations = 210_000;
const loginAttempts = new Map();

if (!accountUsername || !initialPassword || sessionSecret.length < 32) {
  throw new Error(
    "ACCOUNT_USERNAME, INITIAL_PASSWORD and a SESSION_SECRET of at least 32 characters are required.",
  );
}

await mkdir(dataDir, { recursive: true, mode: 0o700 });

async function loadState() {
  if (!existsSync(stateFile)) return { user: null, progress: {} };
  const parsed = JSON.parse(await readFile(stateFile, "utf8"));
  return {
    user: parsed.user ?? null,
    progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
  };
}

let state = await loadState();
let stateQueue = Promise.resolve();

async function persistState() {
  const temporary = `${stateFile}.${process.pid}.tmp`;
  await writeFile(temporary, `${JSON.stringify(state, null, 2)}\n`, {
    mode: 0o600,
  });
  await rename(temporary, stateFile);
}

function mutateState(mutator) {
  const operation = stateQueue.then(async () => {
    const result = await mutator(state);
    await persistState();
    return result;
  });
  stateQueue = operation.catch(() => undefined);
  return operation;
}

function passwordHash(password, salt) {
  return pbkdf2Sync(password, salt, iterations, 32, "sha256").toString("base64url");
}

function safeEqual(left, right) {
  const a = Buffer.from(String(left));
  const b = Buffer.from(String(right));
  return a.length === b.length && timingSafeEqual(a, b);
}

function sign(value) {
  return createHmac("sha256", sessionSecret).update(value).digest("base64url");
}

function sessionToken(user) {
  const encoded = Buffer.from(user.username).toString("base64url");
  const expires = Math.floor(Date.now() / 1000) + sessionSeconds;
  const payload = `${encoded}.${expires}.${user.passwordVersion}`;
  return `${payload}.${sign(payload)}`;
}

function parseCookies(request) {
  return Object.fromEntries(
    String(request.headers.cookie || "")
      .split(";")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) => {
        const separator = part.indexOf("=");
        return separator < 0
          ? [part, ""]
          : [part.slice(0, separator), decodeURIComponent(part.slice(separator + 1))];
      }),
  );
}

function currentUser(request) {
  const token = parseCookies(request).utar_grad_session;
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;
  const [encoded, expiresText, versionText, signature] = parts;
  const payload = `${encoded}.${expiresText}.${versionText}`;
  if (!safeEqual(signature, sign(payload))) return null;
  const expires = Number(expiresText);
  const version = Number(versionText);
  if (!Number.isFinite(expires) || expires < Math.floor(Date.now() / 1000)) return null;
  let username = "";
  try {
    username = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }
  return state.user &&
    state.user.username === username &&
    state.user.passwordVersion === version
    ? state.user
    : null;
}

function securityHeaders(contentType = "application/json; charset=utf-8") {
  return {
    "content-type": contentType,
    "cache-control": "no-store",
    "content-security-policy":
      "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
    "referrer-policy": "no-referrer",
    "x-content-type-options": "nosniff",
    "x-frame-options": "DENY",
    "permissions-policy": "camera=(), microphone=(), geolocation=()",
  };
}

function json(response, statusCode, payload, extraHeaders = {}) {
  response.writeHead(statusCode, {
    ...securityHeaders(),
    ...extraHeaders,
  });
  response.end(JSON.stringify(payload));
}

function setSessionCookie(response, user) {
  const attributes = [
    `utar_grad_session=${encodeURIComponent(sessionToken(user))}`,
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    `Max-Age=${sessionSeconds}`,
  ];
  if (cookieSecure) attributes.push("Secure");
  response.setHeader("set-cookie", attributes.join("; "));
}

function clearSessionCookie(response) {
  const attributes = [
    "utar_grad_session=",
    "HttpOnly",
    "SameSite=Lax",
    "Path=/",
    "Max-Age=0",
  ];
  if (cookieSecure) attributes.push("Secure");
  response.setHeader("set-cookie", attributes.join("; "));
}

async function readBody(request) {
  let total = 0;
  const chunks = [];
  for await (const chunk of request) {
    total += chunk.length;
    if (total > 16_384) throw new Error("BODY_TOO_LARGE");
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if ((request.headers["content-type"] || "").includes("application/json")) {
    return raw ? JSON.parse(raw) : {};
  }
  return Object.fromEntries(new URLSearchParams(raw));
}

function sameOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return true;
  try {
    return new URL(origin).host === request.headers.host;
  } catch {
    return false;
  }
}

function rateLimited(request) {
  const key = String(
    request.headers["x-forwarded-for"] || request.socket.remoteAddress || "unknown",
  )
    .split(",")[0]
    .trim();
  const now = Date.now();
  const record = loginAttempts.get(key) || { count: 0, reset: now + 15 * 60_000 };
  if (record.reset < now) {
    record.count = 0;
    record.reset = now + 15 * 60_000;
  }
  record.count += 1;
  loginAttempts.set(key, record);
  return record.count > 12;
}

function validateNewPassword(password) {
  if (password.length < 10) return "新密码至少需要10个字符。";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "新密码必须同时包含英文字母和数字。";
  }
  if (safeEqual(password, initialPassword)) return "新密码不能继续使用初始密码。";
  return "";
}

async function handleApi(request, response, pathname) {
  if (pathname === "/api/health" && request.method === "GET") {
    return json(response, 200, {
      ok: true,
      service: "utar-english-graduation",
      version: "2.0.0",
      courses: 36,
      chapters: 324,
    });
  }

  if (pathname === "/api/session" && request.method === "GET") {
    const user = currentUser(request);
    return json(response, 200, {
      authenticated: Boolean(user),
      forcePasswordChange: Boolean(user?.forcePasswordChange),
      username: user?.username,
    });
  }

  if (!sameOrigin(request)) {
    return json(response, 403, { error: "请求来源无效。" });
  }

  if (pathname === "/api/login" && request.method === "POST") {
    if (rateLimited(request)) {
      return json(response, 429, { error: "尝试次数过多，请15分钟后再试。" });
    }
    const body = await readBody(request);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    if (!safeEqual(username, accountUsername)) {
      return json(response, 401, { error: "用户名或密码不正确，请重新输入。" });
    }

    let user = state.user;
    if (!user) {
      if (!safeEqual(password, initialPassword)) {
        return json(response, 401, { error: "用户名或密码不正确，请重新输入。" });
      }
      user = await mutateState(async () => {
        const salt = randomBytes(16).toString("base64url");
        state.user = {
          username,
          passwordSalt: salt,
          passwordHash: passwordHash(initialPassword, salt),
          forcePasswordChange: true,
          passwordVersion: 1,
          updatedAt: new Date().toISOString(),
        };
        return state.user;
      });
    } else if (
      user.username !== username ||
      !safeEqual(passwordHash(password, user.passwordSalt), user.passwordHash)
    ) {
      return json(response, 401, { error: "用户名或密码不正确，请重新输入。" });
    }

    setSessionCookie(response, user);
    return json(response, 200, {
      ok: true,
      forcePasswordChange: user.forcePasswordChange,
    });
  }

  if (pathname === "/api/change-password" && request.method === "POST") {
    const user = currentUser(request);
    if (!user) return json(response, 401, { error: "登录已失效，请重新登录。" });
    const body = await readBody(request);
    const password = String(body.password || "");
    const confirmation = String(body.confirmation || "");
    if (password !== confirmation) {
      return json(response, 400, { error: "两次输入的新密码不一致。" });
    }
    const error = validateNewPassword(password);
    if (error) return json(response, 400, { error });
    const updated = await mutateState(async () => {
      const salt = randomBytes(16).toString("base64url");
      state.user = {
        ...state.user,
        passwordSalt: salt,
        passwordHash: passwordHash(password, salt),
        forcePasswordChange: false,
        passwordVersion: state.user.passwordVersion + 1,
        updatedAt: new Date().toISOString(),
      };
      return state.user;
    });
    setSessionCookie(response, updated);
    return json(response, 200, { ok: true });
  }

  if (pathname === "/api/logout" && request.method === "POST") {
    clearSessionCookie(response);
    response.writeHead(303, { location: "/", "cache-control": "no-store" });
    return response.end();
  }

  if (pathname === "/api/progress" && request.method === "GET") {
    const user = currentUser(request);
    if (!user) return json(response, 401, { error: "Unauthorized" });
    return json(response, 200, { progress: Object.values(state.progress) });
  }

  if (pathname === "/api/progress" && request.method === "POST") {
    const user = currentUser(request);
    if (!user) return json(response, 401, { error: "Unauthorized" });
    if (user.forcePasswordChange) {
      return json(response, 403, { error: "Password change required" });
    }
    const body = await readBody(request);
    const itemId = String(body.itemId || "").trim();
    if (!/^[a-z0-9-]+:[a-z0-9-]+$/i.test(itemId) || itemId.length > 120) {
      return json(response, 400, { error: "Invalid item" });
    }
    const score =
      typeof body.score === "number"
        ? Math.max(0, Math.min(100, Math.round(body.score)))
        : null;
    const entry = {
      itemId,
      completed: Boolean(body.completed),
      score,
      updatedAt: new Date().toISOString(),
    };
    await mutateState(async () => {
      state.progress[itemId] = entry;
    });
    return json(response, 200, { progress: entry });
  }

  return false;
}

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
};

async function serveStatic(request, response, pathname) {
  let decoded = "/";
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return json(response, 400, { error: "Bad request" });
  }
  const requested = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const candidate = path.resolve(publicDir, requested);
  const inside = candidate === publicDir || candidate.startsWith(`${publicDir}${path.sep}`);
  let target = inside ? candidate : "";
  try {
    if (!target || !(await stat(target)).isFile()) target = path.join(publicDir, "index.html");
  } catch {
    target = path.join(publicDir, "index.html");
  }
  const extension = path.extname(target).toLowerCase();
  const headers = securityHeaders(contentTypes[extension] || "application/octet-stream");
  headers["cache-control"] =
    path.basename(target) === "index.html"
      ? "no-cache"
      : "public, max-age=31536000, immutable";
  response.writeHead(200, headers);
  createReadStream(target).pipe(response);
}

const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url || "/", `http://${request.headers.host || "localhost"}`);
    if (url.pathname.startsWith("/api/")) {
      const handled = await handleApi(request, response, url.pathname);
      if (handled !== false) return;
      return json(response, 404, { error: "Not found" });
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return json(response, 405, { error: "Method not allowed" }, { allow: "GET, HEAD" });
    }
    return serveStatic(request, response, url.pathname);
  } catch (error) {
    console.error(error);
    return json(response, 500, { error: "Internal server error" });
  }
});

server.listen(port, host, () => {
  console.log(`UTAR graduation dashboard listening on http://${host}:${port}`);
});
