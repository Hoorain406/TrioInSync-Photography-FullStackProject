import Link from "next/link";
export default function ForbiddenPage() { return <section className="page-section section-cream"><div className="auth-card"><p className="eyebrow">403 / ACCESS RESTRICTED</p><h1>This studio space is restricted.</h1><p>Your account does not have permission to open this page.</p><Link href="/" className="button button-dark">Return home</Link></div></section>; }
