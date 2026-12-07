import Link from "next/link";
import Container from "@/components/Container";

export const metadata = { title: "Page not found", description: "The page you're looking for could not be found." };

export default function NotFound() {
  return <section className="not-found section-cream"><Container><p className="eyebrow">404 · OUT OF FRAME</p><h1>This moment<br /><em>isn’t here.</em></h1><p>We couldn’t find the page you were looking for. Let’s find another story.</p><Link href="/portfolio" className="button button-dark">Back to the portfolio <span>↗</span></Link></Container></section>;
}