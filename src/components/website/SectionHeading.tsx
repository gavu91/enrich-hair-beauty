import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  dark = false,
}: SectionHeadingProps) {
  return (
    <header
      className={
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"
      }
    >
      <div
        className={`mb-7 flex items-center gap-4 ${
          align === "center" ? "justify-center" : ""
        }`}
      >
        {align === "left" ? <span className="h-px w-10 bg-gold" /> : null}
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a18454]">
          {eyebrow}
        </p>
        {align === "center" ? <span className="h-px w-10 bg-gold" /> : null}
      </div>
      <h2
        className={`font-serif text-4xl leading-[1.12] tracking-[-0.02em] sm:text-5xl ${
          dark ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-6 text-sm leading-8 ${
            dark ? "text-white/60" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
