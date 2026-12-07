import type { Photo } from "@/data/photos";
import PhotoCard from "./PhotoCard";

type PhotoGridProps = { photos: Photo[] };

export default function PhotoGrid({ photos }: PhotoGridProps) {
  if (!photos.length) return <div className="empty-state"><h3>No photographs found</h3><p>Try another search or category.</p></div>;
  return <div className="photo-grid">{photos.map((photo, index) => <PhotoCard key={photo.id} photo={photo} index={index} />)}</div>;
}