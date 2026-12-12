import Image from "next/image";
import Link from "next/link";
import { serviceCategories } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-obsidian px-6 pb-8 pt-16 text-ivory md:px-10 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
          <div>
            <Link
              href="/"
              aria-label="Enrich Hair & Beauty home"
              className="relative block h-[70px] w-[220px]"
            >
              <Image
                src="/images/brand/logo.png"
                alt="Enrich Hair & Beauty"
                fill
                sizes="220px"
                className="object-contain object-left"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              Beauty, thoughtfully delivered. Experiences, beautifully remembered.
            </p>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link className="hover:text-gold-light" href="/about">About</Link></li>
              <li><Link className="hover:text-gold-light" href="/services">Our Services</Link></li>
              <li><Link className="hover:text-gold-light" href="/pricing">Pricing</Link></li>
              <li><Link className="hover:text-gold-light" href="/gallery">Our Gallery</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Services
            </p>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {serviceCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    className="hover:text-gold-light"
                    href={`/services/${category.slug}`}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold">
              Get in Touch
            </p>
            <div className="mt-5 space-y-3 text-sm leading-6 text-white/55">
              <p><b>Visit us:</b> Placeholder pending confirmation</p>
              <p><b>Call us:</b> Placeholder pending confirmation</p>
              <p><b>Email:</b> Placeholder pending confirmation</p>
              <p><b>Hours:</b> Placeholder pending confirmation</p>
            </div>
            <Link
              href="/book-appointment"
              className="mt-6 inline-flex border-b border-gold pb-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-gold-light"
            >
              Book your appointment
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-7 text-xs text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Enrich Hair & Beauty. All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="hover:text-white/70" href="/privacy-policy">Privacy Policy</Link>
            <Link className="hover:text-white/70" href="/terms-and-conditions">Terms & Conditions</Link>
            <Link className="hover:text-white/70" href="/cancellation-policy">Cancellation Policy</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
