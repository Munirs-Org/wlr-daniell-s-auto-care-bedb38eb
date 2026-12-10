import Link from "next/link";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] text-white"
      aria-labelledby="service-area-hero-heading"
    >
      <div className="mx-auto flex min-h-[85svh] w-full max-w-7xl flex-col justify-center gap-5 px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid min-w-0 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-5 text-center">
          <div className="flex flex-col items-center gap-5">
            <p className="font-semibold text-xs uppercase tracking-wider text-[var(--primary)]">
              Mobile Detailing Across Northern New Jersey
            </p>
            <h1
              id="service-area-hero-heading"
              className="mx-auto max-w-[22ch] text-balance text-[clamp(2rem,4vw,3.75rem)] font-bold leading-tight"
            >
              Mobile Auto Detailing in Northern NJ
            </h1>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">
              Daniell&apos;s Auto Care provides mobile detailing for homes and
              businesses across Northern New Jersey.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                data-open-quote="Mobile Auto Detailing"
                data-quote-mode="quote"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Get a Quote
              </button>
              <Link
                href="/services"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="relative min-h-[240px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
              alt="Front three-quarter view of a dark vehicle"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
