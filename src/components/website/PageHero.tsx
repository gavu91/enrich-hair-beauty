import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  theme?: "light" | "dark";
}

export function PageHero({
  eyebrow,
  title,
  description,
  theme = "dark",
}: PageHeroProps) {
  const dark = theme === "dark";

  return (
    <section
      className={`border-b px-6 py-20 md:px-10 md:py-24 lg:px-14 lg:py-28 ${
        dark
          ? "border-white/10 bg-obsidian text-ivory"
          : "border-border bg-ivory text-foreground"
      }`}
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 flex items-center gap-4">
          <span className="h-px w-10 bg-gold" />
          <p
            className={`text-[10px] font-semibold uppercase tracking-[0.25em] ${
              dark ? "text-gold-light" : "text-[#9b7e50]"
            }`}
          >
            {eyebrow}
          </p>
        </div>
        <h1 className="max-w-4xl font-serif text-5xl leading-[1.02] tracking-[-0.02em] md:text-7xl">
          {title}
        </h1>
        {description ? (
          <p
            className={`mt-7 max-w-2xl text-sm leading-8 md:text-base ${
              dark ? "text-white/65" : "text-muted"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
    </section>
  );
}
