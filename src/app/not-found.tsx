import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center bg-ivory px-6 py-20 text-center md:px-10">
      <div className="mx-auto max-w-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9b7e50]">
          404 — Page not found
        </p>
        <h1 className="mt-6 font-serif text-6xl leading-none text-charcoal md:text-8xl">
          A little lost?
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-muted">
          The page you are looking for may have moved or is not available.
          Return to Enrich Hair & Beauty to continue exploring.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-14 items-center justify-center border border-gold bg-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
