import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = { title: "About", description: "Meet TrioInSync Photography and learn about our thoughtful, people-first approach." };

export default function AboutPage() {
  return <section className="page-section section-cream"><Container>
    <div className="about-intro"><div><p className="eyebrow">A LITTLE ABOUT US</p><h1>Here for the<br /><em>in-between.</em></h1><p className="lead">TrioInSync is a photography studio built around connection, curiosity, and the art of noticing.</p></div><div className="about-image"><Image src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85" alt="A camera ready for a photo session" fill sizes="(max-width: 700px) 100vw, 45vw" /></div></div>
    <div className="about-copy"><SectionHeading eyebrow="OUR PHILOSOPHY" title="Make room for real life." /><div><p>We’re drawn to the moments that don’t ask for attention: the quick glance, the wind in a sleeve, the room just before everyone arrives. They’re often the details that stay with us longest.</p><p>Our process is collaborative and unhurried. We’ll offer direction when it helps, then step back and let things unfold. The result is imagery that feels considered without feeling staged.</p><p>From portraits and weddings to editorial projects and journeys outdoors, we bring the same care to every story: listen closely, look for the light, and keep it human.</p><Link href="/services" className="inline-link">Explore how we work <span>↗</span></Link></div></div>
    <div className="about-note"><p className="eyebrow">THE STUDIO PROMISE</p><p>Thoughtful photographs.<br /><em>Room to be yourself.</em></p></div>
  </Container></section>;
}