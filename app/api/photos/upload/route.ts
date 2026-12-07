import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { apiSession, jsonError } from "@/lib/api";

const formats: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
export async function POST(request: NextRequest) {
  const auth = await apiSession(["ADMIN"]); if ("response" in auth) return auth.response;
  try {
    const form = await request.formData(); const file = form.get("file");
    if (!(file instanceof File)) return jsonError("Choose an image file", 400);
    const extension = formats[file.type]; if (!extension) return jsonError("Use a JPG, PNG, or WebP image", 400);
    if (!file.size || file.size > 8 * 1024 * 1024) return jsonError("Image must be under 8 MB", 400);
    const bytes = Buffer.from(await file.arrayBuffer());
    const validSignature = extension === "jpg" ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
      : extension === "png" ? bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
      : bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
    if (!validSignature) return jsonError("The file contents do not match a supported image", 400);
    const folder = path.join(process.cwd(), "public", "uploads"); await mkdir(folder, { recursive: true });
    const name = `${randomUUID()}.${extension}`; await writeFile(path.join(folder, name), bytes);
    return NextResponse.json({ data: { url: `/uploads/${name}` } }, { status: 201 });
  } catch { return jsonError("Could not upload image", 500); }
}
