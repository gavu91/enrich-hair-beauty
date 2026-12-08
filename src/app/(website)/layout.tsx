import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function WebsiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-[#e8e2d7] bg-[#f8f6f1]/95 backdrop-blur-md">
        <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-6 md:px-10 lg:px-14">
          <Link href="/" className="relative block h-[58px] w-[185px]">
            <Image
              src="/images/brand/logo.png"
              alt="Enrich Hair & Beauty"
              fill
              priority
              sizes="185px"
              className="object-contain object-left"
            />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#514d46] transition-colors duration-300 hover:text-[#b18d56]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="#booking"
            className="hidden border border-[#b18d56] bg-[#171614] px-7 py-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#f8f6f1] transition-all duration-300 hover:bg-[#b18d56] hover:text-[#171614] sm:inline-flex"
          >
            Book Appointment
          </Link>

          <Link
            href="#booking"
            className="border border-[#b18d56] px-4 py-2.5 text-[10px] font-medium uppercase tracking-wider text-obsidian sm:hidden"
          >
            Book Now
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-[#171614] px-6 py-12 text-[#f8f6f1] md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Link
              href="/"
              className="relative block h-[65px] w-[210px]"
            >
              <Image
                src="/images/brand/logo.png"
                alt="Enrich Hair & Beauty"
                fill
                sizes="210px"
                className="object-contain object-left"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
              A place to unwind, feel beautiful and experience exceptional
              hair and beauty care.
            </p>
          </div>


          <div className="text-left md:text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#c5a46d]">
              Discover the Enrich experience
            </p>
            <p className="mt-3 text-sm text-white/55">
              Your beauty. Our passion.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[1440px] border-t border-white/10 pt-5 text-xs text-white/40">
          © 2026 Enrich Hair & Beauty. All rights
          reserved.
        </div>
      </footer>
    </>
  );
}
