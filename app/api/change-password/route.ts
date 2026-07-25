import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getDb } from "../../../db";
import { users } from "../../../db/schema";
import {
  createSessionToken,
  getCurrentUser,
  hashPassword,
  SESSION_COOKIE,
  sessionCookieOptions,
  validateNewPassword,
} from "../../lib/security";

function randomSalt() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.redirect(new URL("/", request.url), 303);

  const form = await request.formData();
  const password = String(form.get("password") ?? "");
  const confirmation = String(form.get("confirmation") ?? "");
  const validationError = validateNewPassword(password);
  if (validationError || password !== confirmation) {
    const reason = password !== confirmation ? "mismatch" : "weak";
    return NextResponse.redirect(
      new URL(`/?error=${reason}`, request.url),
      303,
    );
  }

  const salt = randomSalt();
  const passwordHash = await hashPassword(password, salt);
  const nextVersion = user.passwordVersion + 1;
  const db = getDb();
  await db
    .update(users)
    .set({
      passwordHash,
      passwordSalt: salt,
      forcePasswordChange: false,
      passwordVersion: nextVersion,
      updatedAt: new Date().toISOString(),
    })
    .where(eq(users.username, user.username));

  const updatedUser = {
    ...user,
    passwordHash,
    passwordSalt: salt,
    forcePasswordChange: false,
    passwordVersion: nextVersion,
    updatedAt: new Date().toISOString(),
  };
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.set(
    SESSION_COOKIE,
    await createSessionToken(updatedUser),
    sessionCookieOptions(request.url),
  );
  return response;
}
