"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { compare, hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { emailSchema } from "@/lib/validation";

async function startSession(user: { id: string; email: string; name: string; role: "ADMIN" | "PHOTOGRAPHER" | "CLIENT" }) {
  const token = await createSessionToken(user);
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}

export async function loginAction(formData: FormData) {
  const email = emailSchema.safeParse(String(formData.get("email") || "").toLowerCase());
  const password = String(formData.get("password") || "");
  const callback = String(formData.get("callbackUrl") || "/dashboard");
  if (!email.success || !password) redirect("/login?error=Enter%20a%20valid%20email%20and%20password");
  const user = await prisma.user.findUnique({ where: { email: email.data }, select: { id: true, email: true, name: true, role: true, passwordHash: true } });
  if (!user || !(await compare(password, user.passwordHash))) redirect("/login?error=Email%20or%20password%20is%20incorrect");
  await startSession(user);
  redirect(callback.startsWith("/") && !callback.startsWith("//") ? callback : "/dashboard");
}

export async function registerAction(formData: FormData) {
  const name = String(formData.get("name") || "").trim();
  const email = emailSchema.safeParse(String(formData.get("email") || "").trim().toLowerCase());
  const password = String(formData.get("password") || "");
  if (name.length < 2 || name.length > 100 || !email.success || password.length < 10 || password.length > 100) redirect("/register?error=Use%20a%20valid%20name%2C%20email%2C%20and%20a%20password%20of%2010%2B%20characters");
  if (await prisma.user.findUnique({ where: { email: email.data }, select: { id: true } })) redirect("/register?error=An%20account%20with%20that%20email%20already%20exists");
  const user = await prisma.user.create({ data: { name, email: email.data, passwordHash: await hash(password, 12), role: "CLIENT" }, select: { id: true, email: true, name: true, role: true } });
  await startSession(user);
  redirect("/dashboard");
}

export async function logoutAction() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/");
}
