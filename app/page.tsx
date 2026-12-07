import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import PhotoGrid from "@/components/PhotoGrid";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata = { title: "Home", description: "Explore the photography stories and creative work of TrioInSync Photography." };

export default async function HomePage() {
  const photos = await prisma.photo.findMany({ orderBy: [{ featured: "desc" }, { year: "desc" }], take: 3, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
  return <>
    <section className="hero">
      <Image src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2400&q=90" alt="An elegant wedding scene in warm late-afternoon light" fill priority sizes="100vw" className="hero-image" />
      <div className="hero-shade" />
      <div className="hero-content">
        <p className="hero-kicker">PHOTOGRAPHY · STORYTELLING · FEELING</p>
        <h1>Stories in<br /><em>every frame.</em></h1>
        <p className="hero-copy">Honest moments, thoughtful details, and the beauty of being here.</p>
        <div className="hero-actions"><Link href="/portfolio" className="button button-light">Explore the work <ArrowUpRight size={16} /></Link><Link href="/about" className="hero-text-link">A little about us</Link></div>
      </div>
      <div className="hero-bottom"><span>TRIOINSYNC PHOTOGRAPHY</span><span>01 — 06 / STORIES</span><a href="#featured" aria-label="Scroll to featured work"><ArrowDown size={18} /></a></div>
    </section>
    <section className="section section-cream" id="featured"><Container>
      <div className="split-heading"><SectionHeading eyebrow="A CURATED COLLECTION" title="A few things we’ve seen." description="From intimate celebrations to faraway places, these are some of the stories we’ve had the joy of documenting." /><Link href="/portfolio" className="inline-link">View all photographs <ArrowUpRight size={16} /></Link></div>
      <PhotoGrid photos={photos} />
    </Container></section>
    <section className="home-statement"><Container><p className="eyebrow">OUR WAY OF SEEING</p><h2>Less posing.<br /><em>More feeling.</em></h2><div className="statement-bottom"><p>We believe the most beautiful photographs feel like you. Our approach is relaxed, intentional, and always rooted in the little moments that make a story yours.</p><Link href="/about" className="button button-outline">Meet the studio <ArrowUpRight size={16} /></Link></div></Container></section>
    <section className="section section-sand"><Container><div className="split-heading"><SectionHeading eyebrow="MADE WITH INTENTION" title="A session that feels like you." description="Whether it’s a milestone or simply a day worth remembering, we’ll help you make room for the moments that matter." /><Link href="/services" className="inline-link">Explore services <ArrowUpRight size={16} /></Link></div><div className="home-service-row"><span>01 / Portraits & personal branding</span><span>02 / Weddings & celebrations</span><span>03 / Editorial, travel & more</span></div></Container></section>
  </>;
}
