import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, isObjectId, jsonError } from "@/lib/api";
import { photoSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };
export async function GET(_request: NextRequest, { params }: Context) {
  const { id } = await params; const by = /^[a-f\d]{24}$/i.test(id) ? { id } : { slug: id };
  try { const photo = await prisma.photo.findFirst({ where: by, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } }); return photo ? NextResponse.json({ data: photo }) : jsonError("Photograph not found", 404); }
  catch { return jsonError("Unable to load photograph", 500); }
}

export async function PUT(request: NextRequest, context: Context) { return update(request, context); }
export async function PATCH(request: NextRequest, context: Context) { return update(request, context); }
async function update(request: NextRequest, { params }: Context) {
  const auth = await apiSession(["ADMIN", "PHOTOGRAPHER"]); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Photograph not found", 404);
  try {
    let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
    const parsed = photoSchema.safeParse(body); if (!parsed.success) return jsonError("Invalid photograph fields", 400);
    const photo = await prisma.photo.update({ where: { id }, data: parsed.data, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
    return NextResponse.json({ data: photo });
  } catch (error) { return jsonError("Could not update photograph", error && typeof error === "object" && "code" in error && error.code === "P2025" ? 404 : 500); }
}

export async function DELETE(_request: NextRequest, { params }: Context) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  const { id } = await params; if (!isObjectId(id)) return jsonError("Photograph not found", 404);
  try { await prisma.$transaction([prisma.photoFavorite.deleteMany({ where: { photoId: id } }), prisma.photo.delete({ where: { id } })]); return NextResponse.json({ data: { deleted: true } }); }
  catch (error) { return jsonError("Could not delete photograph", error && typeof error === "object" && "code" in error && error.code === "P2025" ? 404 : 500); }
}
