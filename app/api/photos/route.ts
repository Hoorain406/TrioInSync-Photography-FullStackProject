import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { apiSession, jsonError } from "@/lib/api";
import { photoSchema } from "@/lib/validation";

export async function GET(request: NextRequest) {
  try {
    const query = request.nextUrl.searchParams;
    const q = query.get("q")?.trim().slice(0, 100);
    const category = query.get("category")?.trim().slice(0, 40);
    const pageValue = Number(query.get("page") || 1); const limitValue = Number(query.get("limit") || 12);
    if (!Number.isInteger(pageValue) || pageValue < 1 || !Number.isInteger(limitValue) || limitValue < 1) return jsonError("Page and limit must be positive whole numbers", 400);
    const page = pageValue;
    const take = Math.min(50, limitValue);
    const where = { ...(q ? { OR: [{ title: { contains: q, mode: "insensitive" as const } }, { location: { contains: q, mode: "insensitive" as const } }, { description: { contains: q, mode: "insensitive" as const } }] } : {}), ...(category && category !== "All" ? { category } : {}) };
    const [photos, total] = await Promise.all([
      prisma.photo.findMany({ where, orderBy: [{ featured: "desc" }, { year: "desc" }], skip: (page - 1) * take, take, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } }),
      prisma.photo.count({ where })
    ]);
    return NextResponse.json({ data: photos, pagination: { page, limit: take, total, pages: Math.ceil(total / take) } });
  } catch { return jsonError("Unable to load photographs", 500); }
}

export async function POST(request: NextRequest) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  let body: unknown; try { body = await request.json(); } catch { return jsonError("Invalid JSON body", 400); }
  const parsed = photoSchema.safeParse(body); if (!parsed.success) return jsonError("Invalid photograph fields", 400);
  try {
    const photo = await prisma.photo.create({ data: { ...parsed.data, authorId: auth.session.id }, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
    return NextResponse.json({ data: photo }, { status: 201 });
  } catch (error) { return jsonError("A photograph with that slug may already exist", error && typeof error === "object" && "code" in error && error.code === "P2002" ? 400 : 500); }
}
