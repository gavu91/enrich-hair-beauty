import type { Metadata } from "next";
import Link from "next/link";
import { services, serviceCategories } from "@/data/services";
import { PageHero } from "@/components/website/PageHero";

export const metadata: Metadata = {
  title: "Indicative Pricing",
  description: "View indicative Australian dollar pricing for Enrich Hair & Beauty sample services.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>A clear guide, <span className="italic text-gold">before you begin.</span></>}
        description="The prices below are realistic sample figures in Australian dollars, pending final approval by the salon."
        theme="light"
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto max-w-[1400px]">
          {serviceCategories.map((category) => {
            const categoryServices = services.filter(
              (service) => service.categoryId === category.id,
            );
            return (
              <section key={category.id} className="mb-16 border-t border-border pt-8 last:mb-0">
                <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
                      {category.eyebrow}
                    </p>
                    <h2 className="mt-3 font-serif text-4xl text-charcoal md:text-5xl">
                      {category.name}
                    </h2>
                  </div>
                  <Link
                    href={`/services/${category.slug}`}
                    className="text-[9px] font-semibold uppercase tracking-[0.16em] underline decoration-gold underline-offset-8"
                  >
                    Explore category
                  </Link>
                </div>
                <div className="border-t border-border">
                  {categoryServices.map((service) => (
                    <article
                      key={service.slug}
                      className="grid gap-4 border-b border-border py-6 md:grid-cols-[1.2fr_1fr_auto] md:items-center"
                    >
                      <div>
                        <h3 className="font-serif text-2xl text-charcoal">{service.name}</h3>
                        <p className="mt-2 text-sm leading-6 text-muted">{service.description}</p>
                      </div>
                      <p className="text-xs uppercase tracking-[0.12em] text-muted">
                        Approx. {service.durationMinutes} min
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 md:justify-end">
                        <p className="font-serif text-2xl text-charcoal">
                          ${service.indicativePrice}
                          <span className="ml-1 text-xs text-muted">AUD</span>
                        </p>
                        <div className="flex items-center gap-4">
                          <Link
                            href={`/services/${service.slug}`}
                            className="border-b border-border pb-1 text-[9px] font-semibold uppercase tracking-[0.14em]"
                          >
                            Details
                          </Link>
                          <Link
                            href={`/book-appointment?service=${encodeURIComponent(service.slug)}`}
                            className="border-b border-gold pb-1 text-[9px] font-semibold uppercase tracking-[0.14em]"
                          >
                            Book now
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
          <div className="mt-16 border border-gold bg-[#f1ede4] p-7 md:p-9">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Please note</p>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
              Final pricing, inclusions, duration and treatment suitability are subject to salon
              confirmation. Package prices and service costs shown here are sample placeholders only.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
