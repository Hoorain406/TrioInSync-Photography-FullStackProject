import { requirePageRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import PhotoEditCard from "@/components/PhotoEditCard";
import PhotoCreateForm from "@/components/PhotoCreateForm";
import { deleteBookingAction, deleteContactAction, setUserRoleAction, updateBookingStatusAction } from "@/app/actions/manage";

type Props = { searchParams: Promise<{ error?: string }> };
export default async function AdminPage({ searchParams }: Props) {
  const session = await requirePageRole("ADMIN");
  const [{ error }, users, photos, bookings, messages, services] = await Promise.all([
    searchParams,
    prisma.user.findMany({ orderBy: { createdAt: "asc" }, select: { id: true, name: true, email: true, role: true, createdAt: true } }),
    prisma.photo.findMany({ orderBy: { title: "asc" } }),
    prisma.booking.findMany({ orderBy: { createdAt: "desc" }, include: { client: { select: { id: true, name: true, email: true } }, service: { select: { name: true } } } }),
    prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" }, include: { client: { select: { name: true, email: true } } } }),
    prisma.service.findMany({ orderBy: { name: "asc" } })
  ]);
  return <section className="page-section section-cream"><div className="manage-shell"><p className="eyebrow">ADMINISTRATION · {session.email}</p><h1>Studio overview.</h1>{error && <p className="field-error">{error}</p>}<div className="admin-stats"><span>{photos.length} photographs</span><span>{bookings.length} bookings</span><span>{users.length} accounts</span><span>{messages.length} messages</span></div>
    <h2>Accounts and roles</h2>{users.map(user => <article className="manage-card account-row" key={user.id}><div><strong>{user.name}</strong><p>{user.email}</p></div><form action={setUserRoleAction}><input type="hidden" name="id" value={user.id} /><select name="role" defaultValue={user.role} disabled={user.id === session.id}><option value="CLIENT">Client</option><option value="PHOTOGRAPHER">Photographer</option><option value="ADMIN">Admin</option></select><button className="button button-dark" disabled={user.id === session.id}>Save role</button></form></article>)}
    <h2>Services</h2><div className="manage-card">{services.map(service => <p key={service.id}><strong>{service.name}</strong> · {service.price} {service.active ? "· Active" : "· Hidden"}</p>)}</div>
    <h2>Bookings</h2>{bookings.length ? bookings.map(booking => <article className="manage-card" key={booking.id}><div className="account-row"><div><h3>{booking.service.name} — {booking.client.name}</h3><p>{booking.email} · {booking.preferredDate.toLocaleDateString()} · {booking.details || "No details"}</p></div><div className="action-row"><form action={updateBookingStatusAction}><input type="hidden" name="id" value={booking.id} /><select name="status" defaultValue={booking.status}><option>PENDING</option><option>CONFIRMED</option><option>COMPLETED</option><option>CANCELLED</option></select><button className="button button-dark">Update</button></form><form action={deleteBookingAction}><input type="hidden" name="id" value={booking.id} /><button className="button button-outline">Delete</button></form></div></div></article>) : <p>No booking requests yet.</p>}
    <h2>Contact messages</h2>{messages.length ? messages.map(message => <article className="manage-card" key={message.id}><div className="account-row"><div><strong>{message.name} · {message.email}</strong><p>{message.message}</p><small>Client account: {message.client.name}</small></div><form action={deleteContactAction}><input type="hidden" name="id" value={message.id} /><button className="button button-outline">Delete</button></form></div></article>) : <p>No messages yet.</p>}
    <h2>Add a photograph</h2><article className="manage-card"><PhotoCreateForm /></article>
    <h2>Edit or remove photographs</h2>{photos.map(photo => <PhotoEditCard key={photo.id} photo={photo} canDelete />)}
  </div></section>;
}
