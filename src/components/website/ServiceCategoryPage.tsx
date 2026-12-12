import Image from "next/image";
import { ServiceCard } from "@/components/website/ServiceCard";
import { PageHero } from "@/components/website/PageHero";
import { PrimaryLink } from "@/components/ui/PrimaryButton";
import type { ServiceCategory } from "@/types/content";
import type { Service } from "@/types/content";

export function ServiceCategoryPage({
  category,
  categoryServices,
}: {
  category: ServiceCategory;
  categoryServices: readonly Service[];
}) {
  return (
    <>
      <PageHero
        eyebrow={category.eyebrow}
        title={category.name}
        description={category.description}
      />

      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={category.image}
              alt={`${category.name} at Enrich Hair & Beauty`}
              fill
              sizes="(max-width: 1024px) 100vw, 43vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
              {category.shortName} collection
            </p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-tight text-charcoal md:text-5xl">
              Personalised care, considered from the first conversation.
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-muted">
              Each appointment is approached around individual preferences,
              comfort and the finish you want to create. Detailed benefits,
              durations and indicative prices are listed below.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
                Services
              </p>
              <h2 className="mt-3 font-serif text-4xl text-charcoal md:text-5xl">
                Explore the collection
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-muted">
              Prices and durations are indicative AUD placeholders pending
              salon confirmation.
            </p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {categoryServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian px-6 py-20 text-center text-ivory md:px-10 lg:py-24">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">
          Your {category.shortName.toLowerCase()} experience
        </p>
        <h2 className="mx-auto mt-4 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          Begin with a thoughtful appointment request.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">
          This frontend booking demonstration does not create a live reservation.
        </p>
        <PrimaryLink href="/book-appointment" className="mt-8">
          Request appointment
        </PrimaryLink>
      </section>
    </>
  );
}
