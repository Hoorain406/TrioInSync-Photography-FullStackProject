import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const SESSION_COOKIE = "trioinsync_session";
const secretValue = process.env.AUTH_SECRET;
const secret = secretValue && secretValue.length >= 32 ? new TextEncoder().encode(secretValue) : null;

export type Session = { id: string; email: string; name: string; role: Role };

export async function createSessionToken(user: Session) {
  if (!secret) throw new Error("AUTH_SECRET must be configured before signing in");
  return new SignJWT({ email: user.email, name: user.name, role: user.role })
    .setProtectedHeader({ alg: "HS256" }).setSubject(user.id).setIssuedAt().setExpirationTime("7d").sign(secret);
}

export async function getSession(): Promise<Session | null> {
  if (!secret) return null;
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    if (!payload.sub || typeof payload.email !== "string" || typeof payload.name !== "string" || !["ADMIN", "PHOTOGRAPHER", "CLIENT"].includes(String(payload.role))) return null;
    const user = await prisma.user.findUnique({ where: { id: payload.sub }, select: { id: true, email: true, name: true, role: true } });
    return user ?? null;
  } catch { return null; }
}

export async function requirePageRole(...roles: Role[]) {
  const session = await getSession();
  if (!session) redirect(`/login?callbackUrl=${encodeURIComponent("/dashboard")}`);
  if (roles.length && !roles.includes(session.role)) redirect("/403");
  return session;
}
