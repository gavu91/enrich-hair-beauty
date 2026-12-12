import Image, { getImageProps } from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { galleryItems, offers, testimonials, videos } from "@/data/secondary";
import { serviceCategories } from "@/data/services";
import { SectionHeading } from "@/components/website/SectionHeading";
import { PrimaryLink, SecondaryLink } from "@/components/ui/PrimaryButton";

export const metadata: Metadata = {
  title: "Luxury Hair & Beauty Salon",
  description:
    "Discover thoughtful hair, skin, beauty and wellness experiences at Enrich Hair & Beauty.",
};

const highlights = [
  "Beauty tailored to you",
  "A personal touch, always",
  "Care in every detail",
];

const heroAlt = "Enrich Hair & Beauty luxury salon experience";
const heroImageProps = getImageProps({
  src: "/images/home/hero-desktop.webp",
  alt: heroAlt,
  width: 1672,
  height: 941,
  sizes: "100vw",
  quality: 80,
  fetchPriority: "high",
  style: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
  },
}).props;
const mobileHeroImageProps = getImageProps({
  src: "/images/home/hero-mobile.webp",
  alt: heroAlt,
  width: 1086,
  height: 1448,
  sizes: "100vw",
  quality: 80,
}).props;

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[680px] overflow-hidden bg-obsidian text-ivory lg:min-h-[760px]">
        <picture className="absolute inset-0 z-0">
          <source
            media="(max-width: 639px)"
            srcSet={mobileHeroImageProps.srcSet}
            sizes={mobileHeroImageProps.sizes}
          />
          {/* Next.js recommends a picture source for art-directed image variants. */}
          <img {...heroImageProps} alt={heroAlt} />
        </picture>
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-obsidian/95 via-obsidian/70 to-obsidian/15" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/10" />
        <div className="relative z-20 mx-auto flex min-h-[680px] max-w-[1600px] items-center px-6 py-24 sm:px-10 lg:min-h-[760px] lg:px-14">
          <div className="max-w-[680px]">
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">
                The enrich experience
              </p>
            </div>
            <h1 className="font-serif text-[64px] leading-[0.98] tracking-[-0.035em] sm:text-[82px] lg:text-[100px]">
              Beauty,
              <br />
              <span className="italic text-gold">redefined.</span>
            </h1>
            <p className="mt-8 max-w-md text-sm leading-8 text-white/75 sm:text-base">
              Discover a more beautiful expression of you. At Enrich Hair & Beauty, every detail is considered, every experience is personal, and every visit is an opportunity to feel your best.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <PrimaryLink href="/book-appointment">Book an experience</PrimaryLink>
              <Link
                href="/services"
                className="inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-gold-light"
              >
                Explore our services <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-7">
              {highlights.map((highlight) => (
                <p key={highlight} className="text-[10px] tracking-wide text-white/65">
                  <span className="mr-2 text-gold">♥</span>
                  {highlight}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-ivory px-6 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="relative aspect-[4/5] min-h-[420px] overflow-hidden">
            <Image
              src="/images/home/about-salon.webp"
              alt="Warm salon interior and beauty experience"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
          <div>
            <SectionHeading
              eyebrow="Welcome to Enrich"
              title={<>More than beauty.<br /><span className="italic text-[#a18454]">A feeling that stays.</span></>}
            />
            <p className="mt-7 max-w-[720px] text-sm leading-8 text-muted md:text-base">
              At Enrich Hair & Beauty, we believe beauty is never one-size-fits-all. It's about understanding your style, embracing your individuality and creating an experience that feels entirely yours. From thoughtful consultations to the finishing touches, we're here to make every visit feel special.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex border-b border-gold pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal"
            >
              Discover Enrich
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="The Enrich experience"
            title={<>A world of care, <span className="italic text-[#a18454]">curated around you.</span></>}
            description="Explore our range of hair, skin, beauty and wellness services, each designed to help you look refreshed, feel confident and enjoy a little time for yourself."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
            {serviceCategories.map((category) => (
              <Link
                key={category.id}
                href={`/services/${category.slug}`}
                className="group bg-ivory transition-colors hover:bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#9b7e50]">{category.eyebrow}</p>
                  <h3 className="mt-3 font-serif text-3xl text-charcoal">{category.name}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted">{category.description}</p>
                  <span className="mt-5 inline-flex border-b border-gold pb-1 text-[9px] font-semibold uppercase tracking-[0.16em]">
                    Explore category
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-obsidian px-6 py-24 text-ivory md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            eyebrow="Why Enrich"
            title={<>Because you deserve <span className="italic text-gold">more than just beauty.</span></>}
            description="We believe the best experiences come from feeling heard, understood and genuinely cared for. That's what makes every Enrich visit personal."
            dark
          />
          <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
            {[
              ["Personalised", "Every appointment is tailored to your preferences, lifestyle and the look you want to achieve."],
              ["Consultative", "We take the time to listen, understand your needs and guide you towards the right treatment."],
              ["Professional", "Skilled attention, a thoughtful approach and attention to detail come together in every service."],
              ["Comfortable", "Enjoy a welcoming atmosphere where you can feel at ease, take your time and enjoy the moment."],
            ].map(([title, text]) => (
              <div key={title} className="bg-charcoal p-7 md:p-9">
                <h3 className="font-serif text-3xl text-gold-light">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory px-6 py-24 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="THE ENRICH COLLECTION"
            title={<>A little luxury. <span className="italic text-[#a18454]">A lot of care.</span></>}
            description="Discover thoughtfully paired experiences that bring together your favourite treatments, with a little something extra to enjoy."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {offers.map((offer) => (
              <article key={offer.slug} className="border border-border bg-white p-7 md:p-9">
                <p className="text-[9px] uppercase tracking-[0.18em] text-[#9b7e50]">Enrich package</p>
                <h3 className="mt-4 font-serif text-4xl text-charcoal">{offer.name}</h3>
                <p className="mt-5 text-sm leading-7 text-muted">{offer.description}</p>
                <p className="mt-6 font-serif text-3xl text-charcoal">From ${offer.indicativePrice} AUD</p>
                <Link
                  href={`/offers#${offer.slug}`}
                  className="mt-7 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em]"
                >
                  Explore package
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-24 md:px-10 lg:px-14 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <SectionHeading
              eyebrow="Our signature experience"
              title={<>A moment to pause.<br /><span className="italic text-[#a18454]">A result that feels like you.</span></>}
            />
          </div>
          <div>
            <p className="text-sm leading-8 text-muted md:text-base">
              From a considered consultation to the last finishing detail, Enrich
              brings personal attention to every appointment. Our philosophy is
              not to change who you are, but to help you feel comfortable, cared
              for and beautifully yourself.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em]"
            >
              Discover our philosophy
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-6 py-24 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="A glimpse into enrich"
              title={<>Beauty in every <span className="italic text-[#a18454]">little detail.</span></>}
              description="Discover the artistry, atmosphere and beautiful transformations that make every Enrich experience unique."
            />
            <Link
              href="/gallery"
              className="inline-flex self-start border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em] md:mb-2"
            >
              Explore the gallery
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {galleryItems.map((item) => (
              <Link
                href="/gallery"
                key={item.id}
                className="group relative aspect-[4/5] overflow-hidden"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/75 to-transparent px-5 pb-5 pt-14 text-ivory">
                  <span className="text-[8px] uppercase tracking-[0.16em] text-gold-light">{item.category}</span>
                  <span className="mt-1 block font-serif text-2xl">{item.title}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#efebe3] px-6 py-24 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <SectionHeading
            eyebrow="Customer impressions"
            title={<>Kind words. <span className="italic text-[#a18454]">Lasting impressions.</span></>}
            description="Every visit tells a story. Discover the experiences that make Enrich Hair & Beauty special."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <blockquote key={testimonial.id} className="bg-ivory p-7 md:p-9">
                <p aria-label="Sample 5 out of 5 rating" className="text-sm tracking-[0.2em] text-[#9b7e50]">★★★★★</p>
                <p className="mt-6 font-serif text-2xl leading-relaxed text-charcoal">“{testimonial.quote}”</p>
                <footer className="mt-7 text-[10px] uppercase tracking-[0.16em] text-muted">
                  {testimonial.name} — Australia
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="bg-[#efebe3] px-6 py-24 md:px-10 lg:px-14">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Video & social preview"
              title={<>A little more of <span className="italic text-[#a18454]">Enrich.</span></>}
              description="Video previews are placeholders until approved social or video content is supplied."
            />
            <Link
              href="/videos"
              className="inline-flex self-start border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em] md:mb-2"
            >
              Explore videos
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {videos.map((video) => (
              <Link href="/videos" key={video.id} className="group border border-border bg-ivory">
                <div className="relative flex aspect-video items-center justify-center bg-obsidian">
                  <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center border border-gold text-sm text-gold">▶</span>
                  <span className="absolute bottom-4 left-4 text-[8px] uppercase tracking-[0.16em] text-gold-light">Video placeholder</span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl text-charcoal">{video.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-muted">{video.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      <section className="bg-obsidian px-6 py-24 text-center text-ivory md:px-12 lg:py-28">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold">Your time. Your experience.</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">
          Make time for something beautiful.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/55">
          You deserve a moment that feels entirely yours. Whether it's a fresh new look or a little time to unwind, your Enrich experience starts here.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <PrimaryLink href="/book-appointment">Book your appointment</PrimaryLink>
          <SecondaryLink href="/services">Explore our services</SecondaryLink>
        </div>
      </section>

      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Contact & location"
              title={<>We would love to <span className="italic text-[#a18454]">welcome you.</span></>}
              description="Business contact and location details are placeholders until confirmed by Enrich Hair & Beauty."
            />
            <div className="mt-7 space-y-3 text-sm text-muted">
              <p><b>Visit us:</b> Placeholder pending confirmation</p>
              <p><b>Call us:</b> Placeholder pending confirmation</p>
              <p><b>Opening hours:</b> Placeholder pending confirmation</p>
            </div>
            <Link
              href="/contact"
              className="mt-7 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.16em]"
            >
              Contact Enrich
            </Link>
          </div>
          <div className="flex min-h-[260px] items-center justify-center border border-dashed border-gold bg-[#efebe3] p-8 text-center">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Location map placeholder</p>
              <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-muted">
                A map can be configured once a confirmed salon address is provided.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
