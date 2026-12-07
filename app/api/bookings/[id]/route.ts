import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, isObjectId, jsonError } from "@/lib/api";

type Context = { params: Promise<{ id: string }> };
export async function GET(_request: NextRequest, { params }: Context) {
  const auth = await apiSession(); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Booking not found", 404);
  try {
    const where = auth.session.role === "ADMIN" ? { id } : { id, clientId: auth.session.id };
    const data = await prisma.booking.findFirst({ where, select: { id: true, name: true, email: true, preferredDate: true, details: true, status: true, createdAt: true, service: { select: { name: true } }, clientId: true } });
    return data ? NextResponse.json({ data }) : jsonError("Booking not found", 404);
  } catch { return jsonError("Unable to load booking", 500); }
}
export async function PATCH(request: NextRequest, { params }: Context) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Booking not found", 404);
  let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
  const status = typeof body === "object" && body !== null && "status" in body ? String((body as { status: unknown }).status) : "";
  if (!["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].includes(status)) return jsonError("Invalid booking status", 400);
  try { const data = await prisma.booking.update({ where: { id }, data: { status: status as "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED" }, select: { id: true, status: true } }); return NextResponse.json({ data }); }
  catch (error) { return jsonError("Could not update booking", error && typeof error === "object" && "code" in error && error.code === "P2025" ? 404 : 500); }
}
export async function DELETE(_request: NextRequest, { params }: Context) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Booking not found", 404);
  try { await prisma.booking.delete({ where: { id } }); return NextResponse.json({ data: { deleted: true } }); }
  catch (error) { return jsonError("Could not delete booking", error && typeof error === "object" && "code" in error && error.code === "P2025" ? 404 : 500); }
}
