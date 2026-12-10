import Link from "next/link";

export default function ServiceAreasHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative bg-[var(--background)] text-[var(--foreground)]"
      aria-labelledby="service-areas-hero-heading"
    >
      <div className="mx-auto flex min-h-[85svh] w-full max-w-7xl flex-col px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid flex-1 grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-6">
          <div className="flex min-w-0 flex-col items-center text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
              Daniell&apos;s Auto Care
            </p>
            <h1
              id="service-areas-hero-heading"
              className="mx-auto mt-4 max-w-[18ch] text-balance text-4xl font-bold leading-tight text-white md:text-5xl"
            >
              Mobile Auto Detailing Service Areas
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base font-normal text-[var(--muted-foreground)]">
              We detail vehicles across Northern New Jersey. Tell us your
              location and what your vehicle needs so we can confirm an on-site
              visit.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                data-open-quote="Mobile Detailing Quote"
                data-quote-mode="quote"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Get a Free Quote
              </button>
              <Link
                href="/services"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <div className="flex min-h-[240px] min-w-0 items-center justify-center">
            <img
              src="/assets/images/service-areas__hero__background.jpg"
              alt="Front three-quarter view of a detailed vehicle"
              loading="eager"
              decoding="sync"
              width={1920}
              height={1080}
              className="h-full max-h-[60svh] w-full rounded-[var(--radius-lg)] object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
