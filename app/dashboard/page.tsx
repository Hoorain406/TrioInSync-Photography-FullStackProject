import Link from "next/link";
import { requirePageRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ClientDashboard() {
  const session = await requirePageRole("CLIENT");
  const [bookings, messages] = await Promise.all([
    prisma.booking.findMany({ where: { clientId: session.id }, orderBy: { createdAt: "desc" }, include: { service: { select: { name: true } } } }),
    prisma.contactMessage.findMany({ where: { clientId: session.id }, orderBy: { createdAt: "desc" }, select: { id: true, message: true, createdAt: true } })
  ]);
  return <section className="page-section section-cream"><div className="manage-shell"><p className="eyebrow">CLIENT DASHBOARD</p><h1>Welcome, {session.name}.</h1><p>Requests and messages you submit are saved here and visible only to your account and the studio administrators.</p><div className="dashboard-links"><Link className="button button-dark" href="/services#booking">Request a session</Link><Link className="button button-outline" href="/contact">Send a message</Link></div>
    <h2>Your session requests</h2>{bookings.length ? bookings.map(item => <article className="manage-card" key={item.id}><h3>{item.service.name}</h3><p>Preferred date: {item.preferredDate.toLocaleDateString()} · Status: {item.status}</p><p>{item.details || "No additional details."}</p></article>) : <p>No session requests yet.</p>}
    <h2>Your messages</h2>{messages.length ? messages.map(item => <article className="manage-card" key={item.id}><p>{item.message}</p><small>Sent {item.createdAt.toLocaleDateString()}</small></article>) : <p>No messages yet.</p>}
  </div></section>;
}
