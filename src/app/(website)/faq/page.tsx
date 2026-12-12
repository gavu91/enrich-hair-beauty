import type { Metadata } from "next";
import { faqs } from "@/data/secondary";
import { PageHero } from "@/components/website/PageHero";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Read frequently asked questions about Enrich Hair & Beauty services and booking.",
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently asked"
        title={<>Helpful answers, <span className="italic text-gold">before you arrive.</span></>}
        description="Information for this implementation is clearly distinguished as sample or frontend-demonstration guidance."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1000px]">
          {faqs.map((faq) => (
            <details key={faq.id} className="group border-t border-border py-2 last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left font-serif text-2xl text-charcoal marker:hidden">
                <span>{faq.question}</span>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold text-sm text-[#9b7e50] group-open:rotate-45">+</span>
              </summary>
              <div className="pb-7 pr-12">
                <p className="text-sm leading-7 text-muted">{faq.answer}</p>
                <p className="mt-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9b7e50]">{faq.category}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
