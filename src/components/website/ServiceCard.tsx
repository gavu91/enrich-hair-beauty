import Link from "next/link";
import type { Service } from "@/types/content";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <article className="flex h-full flex-col border-t border-border pt-6">
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-3xl leading-tight text-charcoal">
          {service.name}
        </h3>
        <p className="shrink-0 font-serif text-xl text-[#9b7e50]">
          ${service.indicativePrice}
        </p>
      </div>
      <p className="mt-4 text-sm leading-7 text-muted">{service.description}</p>
      <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.16em] text-muted">
        Approx. {service.durationMinutes} min · Indicative AUD
      </p>
      <Link
        href={`/services/${service.slug}`}
        className="mt-6 inline-flex self-start border-b border-gold pb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal"
      >
        View service
      </Link>
    </article>
  );
}
