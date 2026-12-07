import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
export const metadata: Metadata = { title: "Contact", description: "Get in touch with TrioInSync Photography to start planning your photo story." };
export default function ContactPage() {
  return <section className="page-section section-sand"><Container><div className="contact-layout"><div className="contact-intro"><SectionHeading eyebrow="GET IN TOUCH" title="Have a story in mind?" description="Tell us what you’re dreaming up. We’d love to hear about it, big or small." /><div className="contact-details"><p className="eyebrow">FIND THE STUDIO</p><p>Islamabad, Pakistan<br />Available for projects across Pakistan and beyond.</p><p className="eyebrow">SAY HELLO</p><p><a href="mailto:hello@trioinsync.example">hello@trioinsync.example</a></p><p className="contact-note">Demo contact details — replace with your group&apos;s chosen contact information.</p></div></div><ContactForm /></div></Container></section>;
}
