import Image from "next/image";
import Link from "next/link";
import type { ServiceCategory } from "@/types/content";

export function ServiceCategoryCard({ category }: { category: ServiceCategory }) {
  return (
    <Link
      href={`/services/${category.slug}`}
      className="group border border-border bg-ivory transition-colors hover:bg-white"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-6">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
          {category.eyebrow}
        </p>
        <h3 className="mt-3 font-serif text-3xl text-charcoal">{category.name}</h3>
        <p className="mt-3 text-sm leading-7 text-muted">{category.description}</p>
        <span className="mt-5 inline-flex border-b border-gold pb-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal">
          Explore category
        </span>
      </div>
    </Link>
  );
}
