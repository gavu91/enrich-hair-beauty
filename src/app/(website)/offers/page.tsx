import type { Metadata } from "next";
import { offers } from "@/data/secondary";
import { PageHero } from "@/components/website/PageHero";
import { PrimaryLink } from "@/components/ui/PrimaryButton";

export const metadata: Metadata = {
  title: "Offers & Packages",
  description: "Explore sample offers and packages from Enrich Hair & Beauty.",
};

export default function OffersPage() {
  const featured = offers.find((offer) => offer.featured) ?? offers[0];
  const remaining = offers.filter((offer) => offer.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Offers & packages"
        title={<>More time. <span className="italic text-gold">Thoughtfully paired.</span></>}
        description="A selection of sample packages, with pricing and validity pending salon approval."
        theme="light"
      />
      {featured ? (
        <section className="bg-obsidian px-6 py-20 text-ivory md:px-10 lg:px-14 lg:py-28">
          <article id={featured.slug} className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[1fr_0.8fr] lg:items-end">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold">Featured sample package</p>
              <h2 className="mt-5 font-serif text-5xl md:text-7xl">{featured.name}</h2>
              <p className="mt-6 max-w-2xl text-sm leading-8 text-white/60 md:text-base">{featured.description}</p>
              <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                Included in this sample
              </p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {featured.includedServices.map((service) => (
                  <li key={service}><span className="mr-3 text-gold">✦</span>{service}</li>
                ))}
              </ul>
            </div>
            <div className="border border-white/15 p-7">
              <p className="text-[9px] uppercase tracking-[0.16em] text-gold-light">Package from</p>
              <p className="mt-3 font-serif text-4xl">${featured.indicativePrice} <span className="text-sm">AUD</span></p>
              <p className="mt-5 text-xs text-white/50">{featured.validityLabel}</p>
              <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-gold-light">Sample terms</p>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-white/55">
                {featured.terms.map((term) => <li key={term}>{term}</li>)}
              </ul>
              <PrimaryLink href="/book-appointment" className="mt-7 w-full">Request this package</PrimaryLink>
            </div>
          </article>
        </section>
      ) : null}

      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2">
          {remaining.map((offer) => (
            <article id={offer.slug} key={offer.slug} className="border border-border bg-white p-8 md:p-10">
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Sample package</p>
              <h2 className="mt-4 font-serif text-4xl text-charcoal">{offer.name}</h2>
              <p className="mt-5 text-sm leading-7 text-muted">{offer.description}</p>
              <div className="mt-7 border-t border-border pt-6">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">Included services</p>
                <ul className="mt-4 space-y-2 text-sm text-charcoal">
                  {offer.includedServices.map((service) => (
                    <li key={service}><span className="mr-3 text-gold">✦</span>{service}</li>
                  ))}
                </ul>
              </div>
              <p className="mt-7 font-serif text-3xl text-charcoal">From ${offer.indicativePrice} <span className="text-xs text-muted">AUD</span></p>
              <p className="mt-3 text-xs text-muted">{offer.validityLabel}</p>
              <PrimaryLink href="/book-appointment" className="mt-7">Request an appointment</PrimaryLink>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-[1400px] border-t border-border pt-7">
          <p className="max-w-3xl text-xs leading-6 text-muted">
            All offers are sample content and may not represent approved salon packages.
            Inclusion, validity, duration and final pricing remain subject to confirmation.
          </p>
        </div>
      </section>
    </>
  );
}
