import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse local gallery imagery from Enrich Hair & Beauty with category filtering and lightbox viewing.",
};

export default function GalleryLayout({ children }: { children: ReactNode }) {
  return children;
}
