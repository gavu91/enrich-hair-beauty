"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { serviceCategories } from "@/data/services";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Pricing", href: "/pricing" },
  { label: "Gallery", href: "/gallery" },
  { label: "Videos", href: "/videos" },
  { label: "Offers", href: "/offers" },
  { label: "Contact", href: "/contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesTriggerRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeNavigation = () => {
    setMobileOpen(false);
    setServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-ivory/95 backdrop-blur-md">
      <div
        className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between px-5 md:px-10 lg:px-14"
      >
        <Link
          href="/"
          aria-label="Enrich Hair & Beauty home"
          className="relative block h-[58px] w-[176px] md:w-[185px]"
          onClick={closeNavigation}
        >
          <Image
            src="/images/brand/logo.png"
            alt="Enrich Hair & Beauty"
            fill
            preload
            sizes="185px"
            className="object-contain object-left"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {navigation.map((item) =>
              "hasMenu" in item ? (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  onBlur={(event) => {
                    if (
                      !(event.relatedTarget instanceof Node) ||
                      !event.currentTarget.contains(event.relatedTarget)
                    ) {
                      setServicesOpen(false);
                    }
                  }}
                >
                  <Link
                    href={item.href}
                    ref={servicesTriggerRef}
                    aria-haspopup="menu"
                    aria-expanded={servicesOpen}
                    aria-controls={servicesOpen ? "services-menu" : undefined}
                    onFocus={() => setServicesOpen(true)}
                    onClick={closeNavigation}
                    className={`py-8 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      isActive(item.href)
                        ? "text-[#9b7e50]"
                        : "text-[#514d46] hover:text-[#9b7e50]"
                    }`}
                  >
                    {item.label}
                  </Link>

                  {servicesOpen ? (
                    <div
                      role="menu"
                      id="services-menu"
                      aria-label="Service categories"
                      onKeyDown={(event) => {
                        if (event.key === "Escape") {
                          event.preventDefault();
                          setServicesOpen(false);
                          servicesTriggerRef.current?.focus();
                          return;
                        }
                        if (
                          !["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"].includes(
                            event.key,
                          )
                        ) {
                          return;
                        }
                        const menuItems =
                          event.currentTarget.querySelectorAll<HTMLElement>(
                            '[role="menuitem"]',
                          );
                        if (menuItems.length === 0) return;
                        event.preventDefault();
                        const currentIndex = Array.from(menuItems).findIndex(
                          (menuItem) => menuItem === document.activeElement,
                        );
                        const nextIndex =
                          event.key === "Home"
                            ? 0
                            : event.key === "End"
                              ? menuItems.length - 1
                              : event.key === "ArrowDown" ||
                                  event.key === "ArrowRight"
                                ? (currentIndex + 1) % menuItems.length
                                : (currentIndex - 1 + menuItems.length) %
                                  menuItems.length;
                        menuItems[nextIndex]?.focus();
                      }}
                      className="absolute left-1/2 top-[58px] w-[620px] -translate-x-1/2 border border-border bg-ivory p-5 shadow-[0_24px_60px_rgba(23,22,20,0.14)]"
                    >
                      <div className="grid grid-cols-2 gap-2">
                        {serviceCategories.map((category) => (
                          <Link
                            key={category.id}
                            role="menuitem"
                            href={`/services/${category.slug}`}
                            onClick={closeNavigation}
                            className="group flex min-h-[126px] flex-col justify-between border border-border bg-white/55 p-5 transition-colors hover:border-gold hover:bg-white"
                          >
                            <span className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
                              {category.eyebrow}
                            </span>
                            <span>
                              <span className="block font-serif text-[25px] leading-tight text-charcoal">
                                {category.name}
                              </span>
                              <span className="mt-2 block text-xs leading-5 text-muted">
                                {category.description}
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link
                        href="/services"
                        onClick={closeNavigation}
                        className="mt-4 inline-flex text-[9px] font-semibold uppercase tracking-[0.18em] text-charcoal underline decoration-gold decoration-1 underline-offset-8"
                      >
                        View all services
                      </Link>
                    </div>
                  ) : null}
                </li>
              ) : (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className={`py-8 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      isActive(item.href)
                        ? "text-[#9b7e50]"
                        : "text-[#514d46] hover:text-[#9b7e50]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <Link
          href="/book-appointment"
          className="hidden min-h-12 items-center justify-center border border-gold bg-obsidian px-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-gold hover:text-obsidian lg:inline-flex xl:px-7"
        >
          Book Appointment
        </Link>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center border border-gold text-obsidian lg:hidden"
        >
          <span className="sr-only">
            {mobileOpen ? "Close menu" : "Open menu"}
          </span>
          <span className="relative h-4 w-5" aria-hidden="true">
            <span
              className={`absolute left-0 top-[3px] h-px w-5 bg-current transition-transform ${
                mobileOpen ? "translate-y-[5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[8px] h-px w-5 bg-current transition-opacity ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[13px] h-px w-5 bg-current transition-transform ${
                mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="fixed inset-x-0 bottom-0 top-[82px] z-40 overflow-y-auto border-t border-border bg-ivory px-5 py-7 lg:hidden"
        >
          <ul>
            {navigation.map((item) =>
              "hasMenu" in item ? (
                <li key={item.label} className="border-b border-border">
                  <div className="flex items-center justify-between">
                    <Link
                      href={item.href}
                      onClick={closeNavigation}
                      className="py-5 font-serif text-2xl text-charcoal"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={
                        servicesOpen
                          ? "Collapse service categories"
                          : "Expand service categories"
                      }
                      aria-expanded={servicesOpen}
                      onClick={() => setServicesOpen((open) => !open)}
                      className="flex h-11 w-11 items-center justify-center text-xs text-[#9b7e50]"
                    >
                      {servicesOpen ? "−" : "+"}
                    </button>
                  </div>
                  {servicesOpen ? (
                    <ul className="mb-5 grid grid-cols-1 gap-2">
                      {serviceCategories.map((category) => (
                        <li key={category.id}>
                          <Link
                            href={`/services/${category.slug}`}
                            onClick={closeNavigation}
                            className="block border-l border-gold px-4 py-3"
                          >
                            <span className="block text-[9px] uppercase tracking-[0.16em] text-[#9b7e50]">
                              {category.eyebrow}
                            </span>
                            <span className="mt-1 block text-sm text-charcoal">
                              {category.name}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ) : (
                <li key={item.label} className="border-b border-border">
                  <Link
                    href={item.href}
                    onClick={closeNavigation}
                    className={`block py-5 font-serif text-2xl ${
                      isActive(item.href) ? "text-[#9b7e50]" : "text-charcoal"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
          <Link
            href="/book-appointment"
            onClick={closeNavigation}
            className="mt-8 inline-flex min-h-14 w-full items-center justify-center bg-gold text-[10px] font-semibold uppercase tracking-[0.18em] text-obsidian"
          >
            Book Appointment
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
