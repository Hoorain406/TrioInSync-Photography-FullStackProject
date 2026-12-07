import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, jsonError } from "@/lib/api";
import { bookingSchema } from "@/lib/validation";

export async function GET() {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  try { const data = await prisma.booking.findMany({ orderBy: { createdAt: "desc" }, include: { service: { select: { name: true } }, client: { select: { id: true, name: true, email: true } } } }); return NextResponse.json({ data }); }
  catch { return jsonError("Unable to load booking requests", 500); }
}
export async function POST(request: NextRequest) {
  const auth = await apiSession(["CLIENT"]); if ("response" in auth) return auth.response;
  let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
  const parsed = bookingSchema.safeParse(body); if (!parsed.success || parsed.data.date < new Date(new Date().toDateString())) return jsonError("Invalid booking details or date", 400);
  try {
    const service = await prisma.service.findFirst({ where: { name: parsed.data.service, active: true }, select: { id: true } }); if (!service) return jsonError("Service not found", 400);
    const data = await prisma.booking.create({ data: { name: parsed.data.name, email: parsed.data.email, preferredDate: parsed.data.date, details: parsed.data.details, serviceId: service.id, clientId: auth.session.id }, select: { id: true, name: true, email: true, preferredDate: true, details: true, status: true, createdAt: true, service: { select: { name: true } } } });
    return NextResponse.json({ data }, { status: 201 });
  } catch { return jsonError("Could not save booking", 500); }
}
