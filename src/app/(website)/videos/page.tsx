import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/website/PageHero";
import { videos } from "@/data/secondary";

export const metadata: Metadata = {
  title: "Videos",
  description: "Explore the Enrich Hair & Beauty video and social preview area.",
};

export default function VideosPage() {
  return (
    <>
      <PageHero
        eyebrow="Videos"
        title={<>A closer look at <span className="italic text-gold">the experience.</span></>}
        description="Video placements are prepared for approved YouTube or Instagram content. No external links have been invented."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-3">
          {videos.map((video, index) => (
            <article key={video.id} className="border border-border bg-white">
              {video.embedUrl ? (
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  loading="lazy"
                  allowFullScreen
                  className="aspect-video w-full border-0"
                />
              ) : (
                <div className="relative flex aspect-video items-center justify-center bg-obsidian">
                  <span aria-hidden="true" className="flex h-16 w-16 items-center justify-center rounded-full border border-gold text-gold">▶</span>
                  <span className="absolute bottom-4 left-5 text-[9px] uppercase tracking-[0.18em] text-gold-light">
                    Video placeholder
                  </span>
                </div>
              )}
              <div className="p-7">
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#9b7e50]">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-serif text-3xl text-charcoal">{video.title}</h2>
                <p className="mt-4 text-sm leading-7 text-muted">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-2xl text-xs leading-6 text-muted">
          YouTube or Instagram URLs are not configured. This section will display approved
          embedded content after real video links are supplied.
        </p>
        <Link
          href="/contact"
          className="mt-6 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em]"
        >
          Enquire about social content
        </Link>
      </section>
    </>
  );
}
