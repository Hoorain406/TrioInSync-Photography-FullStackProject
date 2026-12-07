import { requirePageRole } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
import PhotoEditCard from "@/components/PhotoEditCard";

type Props = { searchParams: Promise<{ error?: string }> };
export default async function PhotographerPage({ searchParams }: Props) {
  await requirePageRole("ADMIN", "PHOTOGRAPHER");
  const [{ error }, photos] = await Promise.all([searchParams, prisma.photo.findMany({ orderBy: { title: "asc" } })]);
  return <section className="page-section section-cream"><div className="manage-shell"><p className="eyebrow">PHOTOGRAPHER WORKSPACE</p><h1>Edit the stories.</h1><p>Photographers can update existing photograph details and image URLs. Admins handle uploads, new records, and deletions.</p>{error && <p className="field-error">{error}</p>}{photos.map(photo => <PhotoEditCard key={photo.id} photo={photo} />)}</div></section>;
}
