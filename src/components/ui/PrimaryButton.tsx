import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type SharedProps = {
  children: ReactNode;
  className?: string;
};

type LinkProps = SharedProps & {
  href: string;
};

export function PrimaryLink({ href, children, className = "" }: LinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-14 items-center justify-center border border-gold bg-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:border-gold-light hover:bg-gold-light ${className}`}
    >
      {children}
    </Link>
  );
}

export function SecondaryLink({ href, children, className = "" }: LinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-14 items-center justify-center border border-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold transition-colors duration-300 hover:bg-gold hover:text-obsidian ${className}`}
    >
      {children}
    </Link>
  );
}

export function Button({
  children,
  className = "",
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={`inline-flex min-h-14 items-center justify-center border border-gold bg-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian transition-colors duration-300 hover:border-gold-light hover:bg-gold-light disabled:pointer-events-none disabled:opacity-45 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
