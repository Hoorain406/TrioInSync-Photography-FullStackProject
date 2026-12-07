import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/data/photos";
import FavoriteButton from "./FavoriteButton";

type PhotoCardProps = { photo: Photo; index?: number };

export default function PhotoCard({ photo, index = 0 }: PhotoCardProps) {
  return <article className={`photo-card photo-card-${index % 3}`}>
    <Link href={`/portfolio/${photo.slug || photo.id}`} className="photo-link">
      <div className="photo-image-wrap">
        <Image src={photo.image} alt={photo.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="photo-image" />
        <span className="photo-view">View story <span>↗</span></span>
      </div>
      <div className="photo-caption"><div><p className="photo-category">{photo.category} · {photo.year}</p><h3>{photo.title}</h3></div><span className="photo-location">{photo.location}</span></div>
    </Link>
    <FavoriteButton photoId={photo.id} className="photo-favorite" />
  </article>;
}
