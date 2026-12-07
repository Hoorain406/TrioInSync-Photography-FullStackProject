import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "@/components/Container";
import PhotoGrid from "@/components/PhotoGrid";
import SectionHeading from "@/components/SectionHeading";
import FavoriteButton from "@/components/FavoriteButton";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const photo = await prisma.photo.findUnique({ where: { slug: id }, select: { title: true, description: true } });
  return { title: photo?.title ?? "Story not found", description: photo?.description ?? "Photography story from TrioInSync Photography." };
}

export default async function PhotoDetailPage({ params }: Props) {
  const { id } = await params;
  const photo = await prisma.photo.findUnique({ where: { slug: id }, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
  if (!photo) notFound();
  const related = await prisma.photo.findMany({ where: { category: photo.category, id: { not: photo.id } }, take: 3, select: { id: true, slug: true, title: true, category: true, location: true, year: true, description: true, image: true, featured: true } });
  return <article className="detail-page">
    <section className="detail-hero"><Image src={photo.image} alt={photo.title} fill priority sizes="100vw" className="detail-hero-image" /><div className="detail-hero-shade" /><div className="detail-hero-title"><p className="eyebrow">{photo.category} · {photo.year}</p><h1>{photo.title}</h1><p>{photo.location}</p></div><FavoriteButton photoId={photo.id} className="detail-favorite" /></section>
    <Container><section className="detail-story"><p className="eyebrow">THE STORY</p><p className="detail-description">{photo.description}</p><Link href="/contact" className="inline-link">Plan a story of your own <span>↗</span></Link></section>
      {related.length > 0 && <section className="section related-section"><SectionHeading eyebrow="MORE TO EXPLORE" title="In a similar mood." /><PhotoGrid photos={related} /></section>}
      <div className="detail-back"><Link href="/portfolio" className="inline-link">← Back to the portfolio</Link></div>
    </Container>
  </article>;
}
