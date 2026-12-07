import { randomBytes } from "node:crypto";
import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { emailSchema } from "@/lib/validation";

type GoogleProfile = { email?: string; email_verified?: boolean; name?: string };
type TokenResponse = { access_token?: string };
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get("code"); const state = request.nextUrl.searchParams.get("state");
  const savedState = request.cookies.get("trioinsync_oauth_state")?.value;
  const fail = (message: string) => { const response = NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(message)}`, request.url)); response.cookies.delete("trioinsync_oauth_state"); return response; };
  if (!code || !state || !savedState || state !== savedState) return fail("Google sign-in could not be verified. Please try again.");
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) return fail("Google login is not configured.");
  try {
    const redirectUri = new URL("/api/auth/google/callback", request.url).toString();
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body: new URLSearchParams({ code, client_id: process.env.GOOGLE_CLIENT_ID, client_secret: process.env.GOOGLE_CLIENT_SECRET, redirect_uri: redirectUri, grant_type: "authorization_code" }), cache: "no-store" });
    if (!tokenResponse.ok) return fail("Google sign-in could not be completed.");
    const token = await tokenResponse.json() as TokenResponse;
    if (!token.access_token) return fail("Google did not return an access token.");
    const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { Authorization: `Bearer ${token.access_token}` }, cache: "no-store" });
    if (!profileResponse.ok) return fail("Google profile could not be loaded.");
    const profile = await profileResponse.json() as GoogleProfile;
    const email = emailSchema.safeParse(profile.email?.toLowerCase());
    if (!email.success || profile.email_verified !== true) return fail("Google must provide a verified email address.");
    let user = await prisma.user.findUnique({ where: { email: email.data }, select: { id: true, email: true, name: true, role: true } });
    if (!user) user = await prisma.user.create({ data: { email: email.data, name: (profile.name || email.data).slice(0, 100), passwordHash: await hash(randomBytes(32).toString("hex"), 12), role: "CLIENT" }, select: { id: true, email: true, name: true, role: true } });
    const destination = user.role === "ADMIN" ? "/admin" : user.role === "PHOTOGRAPHER" ? "/photographer" : "/dashboard";
    const response = NextResponse.redirect(new URL(destination, request.url));
    response.cookies.set(SESSION_COOKIE, await createSessionToken(user), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
    response.cookies.delete("trioinsync_oauth_state");
    return response;
  } catch { return fail("Google sign-in is temporarily unavailable."); }
}
