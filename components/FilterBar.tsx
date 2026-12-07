"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import type { CategoryFilter } from "@/data/photos";

type FilterBarProps = {
  category: CategoryFilter;
  setCategory: (category: CategoryFilter) => void;
  search: string;
  setSearch: (search: string) => void;
  sort: string;
  setSort: (sort: string) => void;
  categories: readonly CategoryFilter[];
};

export default function FilterBar({ category, setCategory, search, setSearch, sort, setSort, categories }: FilterBarProps) {
  return <div className="filter-bar">
    <div className="filter-categories" aria-label="Filter by category">{categories.map(item => <button key={item} className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item)}>{item}</button>)}</div>
    <div className="filter-tools">
      <label className="search-field"><Search size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search stories" aria-label="Search photographs" /></label>
      <label className="sort-field"><SlidersHorizontal size={16} /><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort photographs"><option value="featured">Featured first</option><option value="newest">Newest first</option><option value="az">A–Z</option></select></label>
    </div>
  </div>;
}