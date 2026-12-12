import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCategory,
  getRelatedServices,
  getServiceBySlug,
  services,
} from "@/data/services";
import { PageHero } from "@/components/website/PageHero";
import { PrimaryLink } from "@/components/ui/PrimaryButton";
import { ServiceCard } from "@/components/website/ServiceCard";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service not found" };
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const category = getCategory(service.categoryId);
  const relatedServices = getRelatedServices(service);

  return (
    <>
      <PageHero
        eyebrow={category.name}
        title={service.name}
        description={service.description}
      />

      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={service.image}
              alt={service.name}
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover"
            />
          </div>
          <div className="lg:py-8">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
              {category.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-charcoal md:text-5xl">
              The Enrich approach
            </h2>
            <p className="mt-6 text-sm leading-8 text-muted md:text-base">
              {service.longDescription}
            </p>

            <dl className="mt-8 grid grid-cols-2 border-y border-border">
              <div className="border-r border-border py-5 pr-5">
                <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Estimated duration
                </dt>
                <dd className="mt-2 font-serif text-2xl text-charcoal">
                  {service.durationMinutes} min
                </dd>
              </div>
              <div className="py-5 pl-5">
                <dt className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
                  Indicative price
                </dt>
                <dd className="mt-2 font-serif text-2xl text-charcoal">
                  ${service.indicativePrice} AUD
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs leading-5 text-muted">
              Pricing and duration are sample placeholders pending final salon approval.
            </p>
            <PrimaryLink
              href={`/book-appointment?service=${encodeURIComponent(service.slug)}`}
              className="mt-8"
            >
              Request this service
            </PrimaryLink>
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
              Benefits
            </p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal">What this offers</h2>
            <ul className="mt-7 space-y-4">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="border-b border-border pb-4 text-sm text-charcoal">
                  <span className="mr-3 text-gold">✦</span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
              What to expect
            </p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal">Your appointment</h2>
            <ol className="mt-7">
              {service.whatToExpect.map((step, index) => (
                <li
                  key={step}
                  className="grid grid-cols-[44px_1fr] border-t border-border py-5 text-sm leading-7 text-charcoal"
                >
                  <span className="font-serif text-xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {relatedServices.length ? (
        <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
          <div className="mx-auto max-w-[1400px]">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
              Continue exploring
            </p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">
              Related {category.name.toLowerCase()}
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((relatedService) => (
                <ServiceCard key={relatedService.slug} service={relatedService} />
              ))}
            </div>
            <Link
              href={`/services/${category.slug}`}
              className="mt-10 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em]"
            >
              View all {category.name}
            </Link>
          </div>
        </section>
      ) : null}
    </>
  );
}
