"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/types/content";

interface GalleryLightboxProps {
  items: readonly GalleryItem[];
}

export function GalleryLightbox({ items }: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (activeIndex === null) {
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null ? null : (index - 1 + items.length) % items.length,
        );
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? null : (index + 1) % items.length,
        );
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, items.length]);

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={(event) => {
              previousFocusRef.current = event.currentTarget;
              setActiveIndex(index);
            }}
            aria-label={`Open ${item.title} in lightbox`}
            className={`group relative overflow-hidden text-left ${
              index % 3 === 0 ? "lg:col-span-7" : "lg:col-span-5"
            } ${index % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"}`}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              preload={index === 0}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/75 to-transparent px-6 pb-6 pt-20 text-ivory">
              <span className="text-[9px] uppercase tracking-[0.18em] text-gold-light">
                {item.category}
              </span>
              <span className="mt-2 block font-serif text-2xl">{item.title}</span>
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          ref={dialogRef}
          onKeyDown={(event) => {
            if (event.key !== "Tab" || !dialogRef.current) return;
            const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
              'button:not([disabled])',
            );
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (!first || !last) return;
            if (event.shiftKey && document.activeElement === first) {
              event.preventDefault();
              last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
              event.preventDefault();
              first.focus();
            }
          }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian/95 p-4 md:p-10"
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            ref={closeButtonRef}
            className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center border border-white/30 text-xl text-ivory"
          >
            ×
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveIndex(
                (activeIndex - 1 + items.length) % items.length,
              )
            }
            aria-label="Previous image"
            className="absolute left-3 z-10 flex h-12 w-12 items-center justify-center border border-white/30 text-lg text-ivory md:left-8"
          >
            ←
          </button>
          <figure className="relative h-[78vh] w-full max-w-5xl">
            <Image
              src={items[activeIndex].src}
              alt={items[activeIndex].alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
            <figcaption className="absolute -bottom-10 left-0 right-0 text-center text-sm text-white/70">
              {items[activeIndex].title} · {activeIndex + 1} / {items.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={() =>
              setActiveIndex((activeIndex + 1) % items.length)
            }
            aria-label="Next image"
            className="absolute right-3 z-10 flex h-12 w-12 items-center justify-center border border-white/30 text-lg text-ivory md:right-8"
          >
            →
          </button>
        </div>
      ) : null}
    </>
  );
}
