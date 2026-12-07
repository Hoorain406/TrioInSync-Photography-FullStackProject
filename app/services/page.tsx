import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard, { type Service } from "@/components/ServiceCard";
import ServicesBooking from "@/components/ServicesBooking";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Services", description: "Explore photography services and request a session with TrioInSync Photography." };

export default async function ServicesPage() {
  const records = await prisma.service.findMany({ where: { active: true }, orderBy: { name: "asc" } });
  const services: Service[] = records.map((record, index) => ({ number: String(index + 1).padStart(2, "0"), title: record.name, description: record.description, includes: record.includes, price: record.price }));
  return <section className="page-section section-cream"><Container><div className="page-intro"><SectionHeading eyebrow="WHAT WE DO" title="Stories, thoughtfully told." description="Every project begins with a conversation. Here are a few ways we can make something meaningful together." /><span className="intro-note">THE STUDIO<br />SERVICES</span></div>
    <div className="services-grid">{services.map(service => <ServiceCard key={service.number} service={service} />)}</div>
    <section className="booking-section" id="booking"><div className="booking-intro"><p className="eyebrow">YOUR STORY STARTS HERE</p><h2>Let’s make a plan.</h2><p>Sign in with your client account to send a request. Your booking is saved for the studio to review.</p></div><Suspense fallback={<div className="form-card">Loading booking form…</div>}><ServicesBooking /></Suspense></section>
  </Container></section>;
}
