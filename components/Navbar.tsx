"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import type { Session } from "@/lib/auth";

const links = [
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar({ session }: { session: Session | null }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-nav">
      <div className="nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">T<span>i</span>S</span>
          <span className="brand-name">TrioInSync <small>PHOTOGRAPHY</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <Link href="/portfolio?favorites=true" className="nav-heart" aria-label="Portfolio favourites"><Heart size={17} /></Link>
          {session ? <><Link href={session.role === "ADMIN" ? "/admin" : session.role === "PHOTOGRAPHER" ? "/photographer" : "/dashboard"}>{session.name.split(" ")[0]}</Link><form action={logoutAction}><button className="nav-auth-button">Log out</button></form></> : <><Link href="/login">Log in</Link><Link href="/register" className="nav-register">Client account</Link></>}
        </nav>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link href="/portfolio?favorites=true" onClick={() => setOpen(false)}>Saved photographs</Link>
        {session ? <><Link href={session.role === "ADMIN" ? "/admin" : session.role === "PHOTOGRAPHER" ? "/photographer" : "/dashboard"} onClick={() => setOpen(false)}>My account</Link><form action={logoutAction}><button className="nav-auth-button">Log out</button></form></> : <><Link href="/login" onClick={() => setOpen(false)}>Log in</Link><Link href="/register" onClick={() => setOpen(false)}>Client account</Link></>}
      </nav>}
    </header>
  );
}
