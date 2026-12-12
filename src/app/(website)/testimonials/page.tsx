import type { Metadata } from "next";
import { testimonials } from "@/data/secondary";
import { PageHero } from "@/components/website/PageHero";
import { PrimaryLink } from "@/components/ui/PrimaryButton";

export const metadata: Metadata = {
  title: "Testimonials",
  description: "Sample testimonial content for Enrich Hair & Beauty.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title={<>The experience, <span className="italic text-gold">in words.</span></>}
        description="The testimonials on this page are clearly identified sample content and must not be understood as verified customer reviews."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <p className="mb-10 max-w-2xl border-l border-gold pl-5 text-xs leading-6 text-muted">
            Sample ratings are illustrative only. No real customer names or verified
            reviews have been added to this website.
          </p>
          <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.id} className="bg-white p-8 md:p-10">
                <p aria-label="Sample five out of five rating" className="text-sm tracking-[0.2em] text-[#9b7e50]">
                  ★★★★★
                </p>
                <blockquote className="mt-8 font-serif text-3xl leading-relaxed text-charcoal">
                  “{testimonial.quote}”
                </blockquote>
                <footer className="mt-8 border-t border-border pt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {testimonial.name} · Sample
                </footer>
              </article>
            ))}
          </div>
          <PrimaryLink href="/book-appointment" className="mt-12">Request an appointment</PrimaryLink>
        </div>
      </section>
    </>
  );
}
