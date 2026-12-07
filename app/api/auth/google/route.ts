import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  if (!clientId || !process.env.GOOGLE_CLIENT_SECRET) return NextResponse.redirect(new URL("/login?error=Google%20login%20is%20not%20configured", request.url));
  const state = randomUUID();
  const callback = new URL("/api/auth/google/callback", request.url).toString();
  const authorize = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorize.searchParams.set("client_id", clientId); authorize.searchParams.set("redirect_uri", callback);
  authorize.searchParams.set("response_type", "code"); authorize.searchParams.set("scope", "openid email profile"); authorize.searchParams.set("state", state);
  const response = NextResponse.redirect(authorize);
  response.cookies.set("trioinsync_oauth_state", state, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 600 });
  return response;
}
