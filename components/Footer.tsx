import Link from "next/link";

export default function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div><p className="eyebrow">TRIOINSYNC PHOTOGRAPHY</p><h2>Let’s make something<br /><em>worth remembering.</em></h2></div>
      <Link className="button button-light" href="/contact">Start a conversation <span>↗</span></Link>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} TrioInSync Photography</span><span>Made with care, in Pakistan.</span><div><Link href="/portfolio">Portfolio</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></div></div>
  </footer>;
}