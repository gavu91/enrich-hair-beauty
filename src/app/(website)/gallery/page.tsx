"use client";

import { useMemo, useState } from "react";
import { galleryItems } from "@/data/secondary";
import { GalleryLightbox } from "@/components/website/GalleryLightbox";
import { PageHero } from "@/components/website/PageHero";

const filters = ["All", "Hair", "Beauty", "Salon"] as const;

export default function GalleryPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const filteredItems = useMemo(
    () =>
      filter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  return (
    <>
      <PageHero
        eyebrow="The gallery"
        title={<>Details, finishes & <span className="italic text-gold">moments.</span></>}
        description="A curated visual introduction to the Enrich hair, beauty and salon experience."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div role="group" aria-label="Filter gallery" className="mb-10 flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`min-h-11 border px-5 text-[9px] font-semibold uppercase tracking-[0.16em] ${
                  filter === item
                    ? "border-gold bg-gold text-obsidian"
                    : "border-border text-muted"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          {filteredItems.length ? (
            <GalleryLightbox items={filteredItems} />
          ) : (
            <p className="border border-border p-8 text-sm text-muted">No gallery items match this category.</p>
          )}
        </div>
      </section>
    </>
  );
}
