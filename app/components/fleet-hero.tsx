import Link from "next/link";

export default function FleetHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="fleet-hero-heading"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 md:px-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
          Fleet Detailing
        </p>
        <h1
          id="fleet-hero-heading"
          className="mx-auto mt-4 max-w-[22ch] text-balance text-center text-[clamp(1.625rem,4vw,3.5rem)] font-bold leading-[1.08] text-white"
        >
          Mobile Fleet Detailing in Northern NJ
        </h1>
        <p className="mx-auto mt-4 max-w-[52ch] text-center text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
          Daniell&apos;s Auto Care provides on-site interior and exterior
          detailing for businesses across Northern New Jersey.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Fleet Detailing"
            data-quote-mode="quote"
            aria-haspopup="dialog"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Get a Free Quote
          </button>
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            See Detailing Results
          </Link>
        </div>
        <div className="mt-10 w-full">
          <div className="relative mx-auto w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
            <img
              src="/assets/images/fleet-detailing__hero__background.jpg"
              alt="Front three-quarter view of a dark vehicle after detailing"
              loading="eager"
              decoding="sync"
              className="aspect-video w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
