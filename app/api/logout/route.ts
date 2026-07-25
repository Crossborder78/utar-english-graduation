import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "../../lib/security";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/", request.url), 303);
  response.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: new URL(request.url).protocol === "https:",
    sameSite: "lax",
    expires: new Date(0),
    path: "/",
  });
  return response;
}
