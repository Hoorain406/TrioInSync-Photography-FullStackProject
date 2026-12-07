"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type FavoritesContextValue = { favorites: string[]; toggleFavorite: (id: string) => void; enabled: boolean };
const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children, initialFavorites, enabled }: { children: ReactNode; initialFavorites: string[]; enabled: boolean }) {
  const [favorites, setFavorites] = useState<string[]>(initialFavorites);
  const toggleFavorite = (id: string) => {
    if (!enabled) return;
    const action = favorites.includes(id) ? "remove" : "add";
    void fetch("/api/favorites", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ photoId: id, action }) }).then(response => { if (response.ok) setFavorites(current => action === "remove" ? current.filter(item => item !== id) : current.includes(id) ? current : [...current, id]); });
  };
  return <FavoritesContext.Provider value={{ favorites, toggleFavorite, enabled }}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error("useFavorites must be used inside FavoritesProvider");
  return context;
}
