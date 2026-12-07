import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const secretValue = process.env.AUTH_SECRET;
const secret = secretValue && secretValue.length >= 32 ? new TextEncoder().encode(secretValue) : null;
const cookieName = "trioinsync_session";

export async function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get(cookieName)?.value;
  let role: string | null = null;
  if (token && secret) {
    try { const result = await jwtVerify(token, secret); role = typeof result.payload.role === "string" ? result.payload.role : null; }
    catch { role = null; }
  }
  const protectedPath = path.startsWith("/dashboard") || path.startsWith("/admin") || path.startsWith("/photographer");
  if (protectedPath && !role) {
    const login = new URL("/login", request.url); login.searchParams.set("callbackUrl", path + request.nextUrl.search); return NextResponse.redirect(login);
  }
  if (path.startsWith("/admin") && role !== "ADMIN") return NextResponse.redirect(new URL("/403", request.url));
  if (path.startsWith("/photographer") && !["ADMIN", "PHOTOGRAPHER"].includes(role || "")) return NextResponse.redirect(new URL("/403", request.url));
  if ((path === "/login" || path === "/register") && role) return NextResponse.redirect(new URL(role === "ADMIN" ? "/admin" : role === "PHOTOGRAPHER" ? "/photographer" : "/dashboard", request.url));
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*", "/admin/:path*", "/photographer/:path*", "/login", "/register"] };
