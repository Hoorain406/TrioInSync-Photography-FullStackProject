"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { Photo } from "@/data/photos";
import type { CategoryFilter } from "@/data/photos";
import PhotoGrid from "./PhotoGrid";
import FilterBar from "./FilterBar";
import { useFavorites } from "./FavoritesProvider";

export default function PortfolioExplorer({ photos }: { photos: Photo[] }) {
  const params = useSearchParams();
  const { favorites } = useFavorites();
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [onlyFavorites, setOnlyFavorites] = useState(params.get("favorites") === "true");
  const categories = useMemo(() => Array.from(new Set(["All", ...photos.map(photo => photo.category)])), [photos]);

  const filtered = useMemo(() => {
    const result = photos.filter(photo =>
      (category === "All" || photo.category === category) &&
      `${photo.title} ${photo.category} ${photo.location}`.toLowerCase().includes(search.toLowerCase()) &&
      (!onlyFavorites || favorites.includes(photo.id))
    );
    return result.sort((a, b) => sort === "newest" ? b.year.localeCompare(a.year) : sort === "az" ? a.title.localeCompare(b.title) : Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
  }, [photos, category, search, sort, onlyFavorites, favorites]);

  return <div>
    <FilterBar category={category} setCategory={setCategory} search={search} setSearch={setSearch} sort={sort} setSort={setSort} categories={categories} />
    <div className="results-line"><span>{filtered.length} photographs</span><button onClick={() => setOnlyFavorites(!onlyFavorites)} className={onlyFavorites ? "text-toggle active" : "text-toggle"}>{onlyFavorites ? "Showing saved · Show all" : "Show saved only"}</button></div>
    <PhotoGrid photos={filtered} />
  </div>;
}
