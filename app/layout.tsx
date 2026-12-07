import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: { default: "TrioInSync Photography — Stories in Every Frame", template: "%s | TrioInSync Photography" },
  description: "A warm, editorial photography portfolio for portraits, weddings, fashion, travel, nature, and meaningful gatherings."
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const session = await getSession();
  const favorites = session?.role === "CLIENT" ? (await prisma.photoFavorite.findMany({ where: { userId: session.id }, select: { photoId: true } })).map(favorite => favorite.photoId) : [];
  const favoritesKey = `${session?.id ?? "guest"}:${favorites.join(",")}`;
  return <html lang="en"><body><FavoritesProvider key={favoritesKey} initialFavorites={favorites} enabled={session?.role === "CLIENT"}><Navbar session={session} /><main>{children}</main><Footer /></FavoritesProvider></body></html>;
}
