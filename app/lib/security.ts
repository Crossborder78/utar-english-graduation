import { eq } from "drizzle-orm";
import { env } from "cloudflare:workers";
import { cookies } from "next/headers";
import { getDb } from "../../db";
import { users } from "../../db/schema";

const SESSION_COOKIE = "utar_grad_session";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const PBKDF2_ITERATIONS = 120_000;

type UserRow = typeof users.$inferSelect;

function runtimeValue(key: string) {
  const value = (env as unknown as Record<string, unknown>)[key];
  return typeof value === "string" ? value : "";
}

function bytesToBase64Url(bytes: Uint8Array) {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlToBytes(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(
    Math.ceil(value.length / 4) * 4,
    "=",
  );
  const binary = atob(padded);
  return Uint8Array.from(binary, (character) => character.charCodeAt(0));
}

function textToBase64Url(value: string) {
  return bytesToBase64Url(new TextEncoder().encode(value));
}

function base64UrlToText(value: string) {
  return new TextDecoder().decode(base64UrlToBytes(value));
}

async function digest(value: string) {
  return new Uint8Array(
    await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)),
  );
}

function equalBytes(a: Uint8Array, b: Uint8Array) {
  if (a.length !== b.length) return false;
  let difference = 0;
  for (let index = 0; index < a.length; index += 1) {
    difference |= a[index] ^ b[index];
  }
  return difference === 0;
}

async function equalText(a: string, b: string) {
  return equalBytes(await digest(a), await digest(b));
}

function newSalt() {
  return bytesToBase64Url(crypto.getRandomValues(new Uint8Array(16)));
}

export async function hashPassword(password: string, salt: string) {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      salt: base64UrlToBytes(salt),
      iterations: PBKDF2_ITERATIONS,
    },
    keyMaterial,
    256,
  );
  return bytesToBase64Url(new Uint8Array(bits));
}

export function validateNewPassword(password: string) {
  if (password.length < 10) return "新密码至少需要10个字符";
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "新密码必须同时包含英文字母和数字";
  }
  return "";
}

export async function authenticate(username: string, password: string) {
  const configuredUsername = runtimeValue("ACCOUNT_USERNAME");
  const initialPassword = runtimeValue("INITIAL_PASSWORD");
  if (!configuredUsername || !initialPassword) return null;
  if (!(await equalText(username, configuredUsername))) return null;

  const db = getDb();
  let [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);

  if (!user) {
    if (!(await equalText(password, initialPassword))) return null;
    const salt = newSalt();
    const passwordHash = await hashPassword(initialPassword, salt);
    await db.insert(users).values({
      username,
      passwordHash,
      passwordSalt: salt,
      forcePasswordChange: true,
      passwordVersion: 1,
    });
    [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  }

  const candidate = await hashPassword(password, user.passwordSalt);
  return equalBytes(base64UrlToBytes(candidate), base64UrlToBytes(user.passwordHash))
    ? user
    : null;
}

async function signSession(payload: string) {
  const secret = runtimeValue("SESSION_SECRET");
  if (!secret) throw new Error("SESSION_SECRET is unavailable");
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(payload),
  );
  return bytesToBase64Url(new Uint8Array(signature));
}

export async function createSessionToken(user: UserRow) {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const payload = `${textToBase64Url(user.username)}.${expires}.${user.passwordVersion}`;
  return `${payload}.${await signSession(payload)}`;
}

export function sessionCookieOptions(requestUrl?: string) {
  return {
    httpOnly: true,
    secure: requestUrl ? new URL(requestUrl).protocol === "https:" : true,
    sameSite: "lax" as const,
    maxAge: SESSION_SECONDS,
    path: "/",
  };
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;
  const [encodedUsername, expiresText, versionText, signature] = parts;
  const payload = `${encodedUsername}.${expiresText}.${versionText}`;
  if (!(await equalText(signature, await signSession(payload)))) return null;

  const expires = Number(expiresText);
  const version = Number(versionText);
  if (!Number.isFinite(expires) || expires < Math.floor(Date.now() / 1000)) {
    return null;
  }

  let username = "";
  try {
    username = base64UrlToText(encodedUsername);
  } catch {
    return null;
  }
  const db = getDb();
  const [user] = await db.select().from(users).where(eq(users.username, username)).limit(1);
  if (!user || user.passwordVersion !== version) return null;
  return user;
}

export { SESSION_COOKIE };
