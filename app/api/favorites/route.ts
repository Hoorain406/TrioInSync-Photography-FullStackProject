import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, isObjectId, jsonError } from "@/lib/api";

export async function GET() {
  const auth = await apiSession(["CLIENT"]); if ("response" in auth) return auth.response;
  try { const favorites = await prisma.photoFavorite.findMany({ where: { userId: auth.session.id }, select: { photo: { select: { id: true, slug: true, title: true } } } }); return NextResponse.json({ data: favorites.map(item => item.photo) }); }
  catch { return jsonError("Unable to load saved photographs", 500); }
}
export async function POST(request: NextRequest) {
  const auth = await apiSession(["CLIENT"]); if ("response" in auth) return auth.response;
  let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
  if (typeof body !== "object" || body === null || !("photoId" in body) || !isObjectId(String((body as { photoId: unknown }).photoId))) return jsonError("Invalid photograph", 400);
  const { photoId, action } = body as { photoId: string; action: string };
  if (action !== "add" && action !== "remove") return jsonError("Action must be add or remove", 400);
  try {
    if (action === "add") await prisma.photoFavorite.upsert({ where: { userId_photoId: { userId: auth.session.id, photoId } }, update: {}, create: { userId: auth.session.id, photoId } });
    else await prisma.photoFavorite.deleteMany({ where: { userId: auth.session.id, photoId } });
    return NextResponse.json({ data: { saved: action === "add" } });
  } catch { return jsonError("Could not update saved photographs", 500); }
}
