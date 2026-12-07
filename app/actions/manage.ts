"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { photoSchema } from "@/lib/validation";

function photoData(formData: FormData) {
  return photoSchema.safeParse({ slug: formData.get("slug"), title: formData.get("title"), category: formData.get("category"), location: formData.get("location"), year: formData.get("year"), description: formData.get("description"), image: formData.get("image"), featured: formData.get("featured") === "on" });
}

export async function createPhotoAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const parsed = photoData(formData); if (!parsed.success) redirect("/admin?error=Please%20check%20the%20photo%20fields");
  try { await prisma.photo.create({ data: { ...parsed.data, authorId: session.id } }); } catch { redirect("/admin?error=That%20photo%20slug%20is%20already%20in%20use"); }
  revalidatePath("/"); revalidatePath("/portfolio"); revalidatePath("/admin");
}

export async function updatePhotoAction(formData: FormData) {
  const session = await getSession(); if (!session || !["ADMIN", "PHOTOGRAPHER"].includes(session.role)) redirect("/403");
  const id = String(formData.get("id") || ""); const parsed = photoData(formData); if (!/^[a-f\d]{24}$/i.test(id) || !parsed.success) redirect("/photographer?error=Please%20check%20the%20photo%20fields");
  try { await prisma.photo.update({ where: { id }, data: parsed.data }); } catch { redirect("/photographer?error=Could%20not%20update%20that%20photo"); }
  revalidatePath("/"); revalidatePath("/portfolio"); revalidatePath("/admin"); revalidatePath("/photographer");
}

export async function deletePhotoAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const id = String(formData.get("id") || ""); if (!/^[a-f\d]{24}$/i.test(id)) redirect("/admin?error=Invalid%20photo");
  await prisma.$transaction([prisma.photoFavorite.deleteMany({ where: { photoId: id } }), prisma.photo.delete({ where: { id } })]); revalidatePath("/"); revalidatePath("/portfolio"); revalidatePath("/admin");
}

export async function setUserRoleAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const id = String(formData.get("id") || ""); const role = String(formData.get("role") || "");
  if (!/^[a-f\d]{24}$/i.test(id) || !["ADMIN", "PHOTOGRAPHER", "CLIENT"].includes(role) || id === session.id) redirect("/admin?error=That%20role%20change%20is%20not%20allowed");
  await prisma.user.update({ where: { id }, data: { role: role as "ADMIN" | "PHOTOGRAPHER" | "CLIENT" } }); revalidatePath("/admin");
}

export async function updateBookingStatusAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const id = String(formData.get("id") || ""); const status = String(formData.get("status") || "");
  if (!/^[a-f\d]{24}$/i.test(id) || !["PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"].includes(status)) redirect("/admin?error=Invalid%20booking%20update");
  await prisma.booking.update({ where: { id }, data: { status: status as "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED" } }); revalidatePath("/admin"); revalidatePath("/dashboard");
}

export async function deleteContactAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const id = String(formData.get("id") || ""); if (!/^[a-f\d]{24}$/i.test(id)) redirect("/admin?error=Invalid%20message");
  await prisma.contactMessage.delete({ where: { id } }); revalidatePath("/admin");
}

export async function deleteBookingAction(formData: FormData) {
  const session = await getSession(); if (session?.role !== "ADMIN") redirect("/403");
  const id = String(formData.get("id") || ""); if (!/^[a-f\d]{24}$/i.test(id)) redirect("/admin?error=Invalid%20booking");
  await prisma.booking.delete({ where: { id } }); revalidatePath("/admin");
}
