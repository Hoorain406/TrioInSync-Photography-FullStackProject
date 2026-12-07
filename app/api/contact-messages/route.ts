import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, jsonError } from "@/lib/api";
import { contactSchema } from "@/lib/validation";

export async function GET() {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  try { const data = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, include: { client: { select: { id: true, name: true, email: true } } } }); return NextResponse.json({ data }); }
  catch { return jsonError("Unable to load messages", 500); }
}
export async function POST(request: NextRequest) {
  const auth = await apiSession(["CLIENT"]); if ("response" in auth) return auth.response;
  let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
  const parsed = contactSchema.safeParse(body); if (!parsed.success) return jsonError("Invalid message details", 400);
  try {
    const data = await prisma.contactMessage.create({ data: { ...parsed.data, clientId: auth.session.id }, select: { id: true, name: true, email: true, message: true, createdAt: true } });
    return NextResponse.json({ data }, { status: 201 });
  } catch { return jsonError("Could not save message", 500); }
}
