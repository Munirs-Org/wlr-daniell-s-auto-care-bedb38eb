import Link from "next/link";

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative bg-[var(--background)] text-[var(--foreground)]"
      style={{ paddingTop: "clamp(40px, 3.75vw, 72px)" }}
    >
      <div className="mx-auto flex min-h-[calc(100svh-72px)] max-w-7xl flex-col justify-between px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 py-10 text-center md:py-14">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
            Mobile Detailing · Northern NJ
          </p>
          <h1 className="max-w-[17ch] text-balance text-[clamp(1.875rem,4.5vw,3.75rem)] font-bold leading-[1.06]">
            Auto Detailing &amp; Paint Protection
          </h1>
          <p className="max-w-[55ch] text-pretty text-base font-normal text-[var(--muted-foreground)]">
            Mobile auto detailing services in Northern NJ, including interior
            and exterior care, ceramic coating, and paint protection film.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Get a Free Quote
            </button>
            <Link
              href="/gallery"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              See Before &amp; After
            </Link>
          </div>
        </div>

        <div className="relative mt-6 w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
          <img
            src="/assets/images/services__hero__background.jpg"
            alt="Front three-quarter view of a detailed vehicle, showing the headlamp and reflections across the hood."
            width={1600}
            height={700}
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="aspect-[16/7] h-auto w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}
