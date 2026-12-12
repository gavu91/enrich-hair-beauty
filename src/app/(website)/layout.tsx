import type { ReactNode } from "react";
import { Footer } from "@/components/website/Footer";
import { Header } from "@/components/website/Header";

export default function WebsiteLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[100] bg-gold px-4 py-3 text-xs font-semibold text-obsidian focus:not-sr-only"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  );
}
