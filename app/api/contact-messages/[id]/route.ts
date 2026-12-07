import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, isObjectId, jsonError } from "@/lib/api";

type Context = { params: Promise<{ id: string }> };
export async function GET(_request: NextRequest, { params }: Context) {
  const auth = await apiSession(); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Message not found", 404);
  const where = auth.session.role === "ADMIN" ? { id } : { id, clientId: auth.session.id };
  try { const data = await prisma.contactMessage.findFirst({ where, select: { id: true, name: true, email: true, message: true, createdAt: true, clientId: true } }); return data ? NextResponse.json({ data }) : jsonError("Message not found", 404); }
  catch { return jsonError("Unable to load message", 500); }
}
export async function DELETE(_request: NextRequest, { params }: Context) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Message not found", 404);
  try { await prisma.contactMessage.delete({ where: { id } }); return NextResponse.json({ data: { deleted: true } }); }
  catch (error) { return jsonError("Could not delete message", error && typeof error === "object" && "code" in error && error.code === "P2025" ? 404 : 500); }
}
