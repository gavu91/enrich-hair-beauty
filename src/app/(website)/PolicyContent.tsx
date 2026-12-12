import type { ReactNode } from "react";

export function PolicyContent({ children }: { children: ReactNode }) {
  return (
    <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
      <div className="mx-auto max-w-[900px] divide-y divide-border border-y border-border">
        {children}
      </div>
    </section>
  );
}

export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="py-8 md:py-10">
      <h2 className="font-serif text-3xl text-charcoal md:text-4xl">{title}</h2>
      <div className="mt-5 max-w-3xl text-sm leading-8 text-muted">{children}</div>
    </section>
  );
}
