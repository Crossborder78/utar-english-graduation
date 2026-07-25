import { NextResponse } from "next/server";
import {
  authenticate,
  createSessionToken,
  SESSION_COOKIE,
  sessionCookieOptions,
} from "../../lib/security";

export async function POST(request: Request) {
  const form = await request.formData();
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");

  try {
    const user = await authenticate(username, password);
    if (!user) {
      return NextResponse.redirect(new URL("/?error=login", request.url), 303);
    }

    const response = NextResponse.redirect(new URL("/", request.url), 303);
    response.cookies.set(
      SESSION_COOKIE,
      await createSessionToken(user),
      sessionCookieOptions(request.url),
    );
    return response;
  } catch {
    return NextResponse.redirect(new URL("/?error=system", request.url), 303);
  }
}
