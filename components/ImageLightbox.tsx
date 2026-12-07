"use client";

import Image from "next/image";
import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { Photo } from "@/data/photos";

type ImageLightboxProps = { photos: Photo[]; activeIndex: number | null; setActiveIndex: (index: number | null) => void };

export default function ImageLightbox({ photos, activeIndex, setActiveIndex }: ImageLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((activeIndex + 1) % photos.length);
      if (event.key === "ArrowLeft") setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", handleKey); document.body.style.overflow = ""; };
  }, [activeIndex, photos.length, setActiveIndex]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={photo.title} onClick={() => setActiveIndex(null)}>
    <button className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label="Close image"><X /></button>
    <button className="lightbox-arrow left" onClick={event => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + photos.length) % photos.length); }} aria-label="Previous image"><ChevronLeft /></button>
    <div className="lightbox-content" onClick={event => event.stopPropagation()}><div className="lightbox-image"><Image src={photo.image} alt={photo.title} fill sizes="90vw" /></div><p>{photo.category} · {photo.title} · {photo.location}</p></div>
    <button className="lightbox-arrow right" onClick={event => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % photos.length); }} aria-label="Next image"><ChevronRight /></button>
  </div>;
}