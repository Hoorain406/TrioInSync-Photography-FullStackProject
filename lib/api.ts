import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import type { Role } from "@prisma/client";

export function jsonError(error: string, status: number) { return NextResponse.json({ error }, { status }); }
export async function apiSession(roles?: Role[]) {
  const session = await getSession();
  if (!session) return { response: jsonError("Authentication required", 401) } as const;
  if (roles && !roles.includes(session.role)) return { response: jsonError("You do not have permission to do this", 403) } as const;
  return { session } as const;
}
export function isObjectId(value: string) { return /^[a-f\d]{24}$/i.test(value); }
export function isSlug(value: string) { return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value); }
