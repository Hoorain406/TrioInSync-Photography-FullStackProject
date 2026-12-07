import type { Metadata } from "next";
import { Suspense } from "react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import PortfolioExplorer from "@/components/PortfolioExplorer";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = { title: "Portfolio", description: "Browse the complete TrioInSync photography portfolio by category, search, and sort." };

export default async function PortfolioPage() {
  const photos = await prisma.photo.findMany({ orderBy: [{ featured: "desc" }, { year: "desc" }], select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
  return <section className="page-section section-cream"><Container><div className="page-intro"><SectionHeading eyebrow="THE PORTFOLIO" title="A collection of moments." description="Every frame holds a feeling. Explore portraits, celebrations, places, and everything in between." /><span className="intro-note">SELECTED WORK<br />2023 — 2026</span></div><Suspense fallback={<p>Loading photographs…</p>}><PortfolioExplorer photos={photos} /></Suspense></Container></section>;
}
