import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { ServiceCategoryCard } from "@/components/website/ServiceCategoryCard";
import { PrimaryLink } from "@/components/ui/PrimaryButton";
import { serviceCategories } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore hair, skin, beauty and wellness services from Enrich Hair & Beauty.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title={<>Care for every <span className="italic text-gold">part of you.</span></>}
        description="Explore a considered collection of hair, skin, beauty and wellness appointments."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((category) => (
              <ServiceCategoryCard key={category.id} category={category} />
            ))}
          </div>
          <div className="mt-14 border border-border bg-[#efebe3] p-7 md:flex md:items-center md:justify-between md:p-9">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
                Find your appointment
              </p>
              <p className="mt-3 max-w-2xl font-serif text-3xl text-charcoal">
                Compare the full collection through detailed service pages.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-0">
              <PrimaryLink href="/pricing">View indicative pricing</PrimaryLink>
              <PrimaryLink href="/book-appointment" className="border-charcoal bg-charcoal text-ivory">
                Request appointment
              </PrimaryLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
