"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { bookingSchema, contactSchema } from "@/lib/validation";

export type FormResult = { ok: boolean; message: string };
const fail = (message: string): FormResult => ({ ok: false, message });

export async function createBookingAction(_previous: FormResult, formData: FormData): Promise<FormResult> {
  const session = await getSession();
  if (!session) return fail("Please sign in with a client account before requesting a session.");
  if (session.role !== "CLIENT") return fail("Only client accounts can request a session.");
  const parsed = bookingSchema.safeParse({ name: formData.get("name"), email: formData.get("email"), service: formData.get("service"), date: formData.get("date"), details: formData.get("details") || "" });
  if (!parsed.success || parsed.data.date < new Date(new Date().toDateString())) return fail("Check the required fields and choose a date today or later.");
  const service = await prisma.service.findFirst({ where: { name: parsed.data.service, active: true }, select: { id: true } });
  if (!service) return fail("Choose one of the available photography services.");
  await prisma.booking.create({ data: { name: parsed.data.name, email: parsed.data.email, preferredDate: parsed.data.date, details: parsed.data.details, clientId: session.id, serviceId: service.id } });
  revalidatePath("/dashboard"); revalidatePath("/admin");
  return { ok: true, message: "Your session request has been saved. The studio will be in touch." };
}

export async function createContactAction(_previous: FormResult, formData: FormData): Promise<FormResult> {
  const session = await getSession();
  if (!session) return fail("Please sign in with a client account before sending a message.");
  if (session.role !== "CLIENT") return fail("Only client accounts can send a message.");
  const parsed = contactSchema.safeParse({ name: formData.get("name"), email: formData.get("email"), message: formData.get("message") });
  if (!parsed.success) return fail("Enter your name, a valid email, and a message of at least 10 characters.");
  await prisma.contactMessage.create({ data: { ...parsed.data, clientId: session.id } });
  revalidatePath("/admin"); revalidatePath("/dashboard");
  return { ok: true, message: "Your message has been saved for the studio." };
}
