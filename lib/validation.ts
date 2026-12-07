import { z } from "zod";

export const emailSchema = z.string().trim().email().max(254);
export const photoSchema = z.object({
  slug: z.string().trim().min(2).max(80).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().trim().min(2).max(100), category: z.string().trim().min(2).max(40),
  location: z.string().trim().min(2).max(100), year: z.string().regex(/^20\d{2}$/),
  description: z.string().trim().min(10).max(1200),
  image: z.string().trim().min(3).max(2048).refine(value => value.startsWith("/uploads/") ? !value.includes("..") && !value.includes("\\") : (() => { try { const url = new URL(value); return url.protocol === "https:" && url.hostname === "images.unsplash.com"; } catch { return false; } })(), "Use a studio upload or approved HTTPS image URL"),
  featured: z.boolean().default(false)
});
export const bookingSchema = z.object({ name: z.string().trim().min(2).max(100), email: emailSchema, service: z.string().trim().min(2).max(100), date: z.coerce.date(), details: z.string().trim().max(2000).default("") });
export const contactSchema = z.object({ name: z.string().trim().min(2).max(100), email: emailSchema, message: z.string().trim().min(10).max(4000) });
