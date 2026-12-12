import Image from "next/image";
import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { SectionHeading } from "@/components/website/SectionHeading";
import { PrimaryLink } from "@/components/ui/PrimaryButton";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about the thoughtful, personal approach of Enrich Hair & Beauty.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Enrich"
        title={<>A more personal approach to <span className="italic text-gold">feeling your best.</span></>}
        description="At Enrich Hair & Beauty, beauty is about more than the final result. It's about feeling comfortable, understood and confident in every moment of your experience.."
      />
      <section className="bg-ivory px-6 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              eyebrow="Our philosophy"
              title={<>Beauty with purpose, <span className="italic text-[#a18454]">confidence with character.</span></>}
            />
            <div className="mt-7 space-y-5 text-sm leading-8 text-muted md:text-base">
              <p>
                We bring hair, skin, beauty and wellness together through an approach that celebrates individuality. Every person has their own style, preferences and idea of feeling their best — and we believe their experience should reflect that.
              </p>
              <p>
                From the first conversation to the finishing touches, our focus is on creating results that feel effortless, experiences that feel welcoming and moments that make time for yourself worthwhile.
              </p>
            </div>
            <PrimaryLink href="/services" className="mt-9">Explore services</PrimaryLink>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/home/about-salon.webp"
              alt="The considered atmosphere of Enrich Hair & Beauty"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-obsidian px-6 py-24 text-ivory md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="The Enrich approach"
            title={<>Every appointment begins with <span className="italic text-gold">attention.</span></>}
            dark
          />
          <div className="mt-12 grid gap-px border border-white/10 bg-white/10 md:grid-cols-3">
            {[
              ["01", "Listen", "We start with preferences, priorities and the way you want to feel, rather than a fixed idea of beauty."],
              ["02", "Consider", "Services are discussed around your individual features, routine and practical expectations."],
              ["03", "Create", "Care and finishing details work together to produce a result that feels polished and personally yours."],
            ].map(([number, title, text]) => (
              <article key={number} className="bg-charcoal p-8 md:p-10">
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">{number}</p>
                <h3 className="mt-5 font-serif text-4xl text-gold-light">{title}</h3>
                <p className="mt-5 text-sm leading-7 text-white/55">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-24 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="The customer experience"
            title={<>Calm in the moment.<br /><span className="italic text-[#a18454]">Confidence to leave with.</span></>}
            description="The Enrich experience is designed to feel warm and composed, while keeping each appointment clear and focused."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Welcome", "A relaxed introduction and a clear conversation before the appointment begins."],
              ["Personalise", "A service plan shaped by your preferences, features and lifestyle."],
              ["Care", "Thoughtful attention throughout, with comfort and quality in balance."],
              ["Finish", "A polished result and practical guidance for what follows."],
            ].map(([title, text]) => (
              <article key={title} className="border-t border-gold pt-6">
                <h3 className="font-serif text-3xl text-charcoal">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{text}</p>
              </article>
            ))}
          </div>
          <div className="mt-14 flex flex-wrap gap-4">
            <PrimaryLink href="/book-appointment">Request an appointment</PrimaryLink>
            <PrimaryLink href="/gallery" className="border-charcoal bg-charcoal text-ivory hover:bg-obsidian">View the gallery</PrimaryLink>
          </div>
        </div>
      </section>
    </>
  );
}
