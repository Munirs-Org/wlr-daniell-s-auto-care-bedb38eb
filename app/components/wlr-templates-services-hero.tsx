import Link from "next/link";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative overflow-hidden bg-[var(--color-background)]"
      aria-labelledby="wlr-services-hero-heading"
    >
      <div className="relative flex min-h-[78svh] items-center">
        {/* Background image layer: right-weighted vehicle on black stage */}
        <div className="absolute inset-0">
          <img
            src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
            alt="Daniell's Auto Care hero"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          {/* Directional scrim confined to the copy side */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent"
          />
        </div>

        {/* Copy layer */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
          <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
                Daniell&apos;s Auto Care
              </p>
              <h1
                id="wlr-services-hero-heading"
                className="mt-3 text-balance text-[clamp(2.25rem,5.5vw,4.75rem)] font-bold leading-[1.04] tracking-tight text-white"
              >
                Mobile Car Detailing
              </h1>
              <p className="mt-4 max-w-[38ch] text-pretty text-base font-normal leading-relaxed text-white/90 md:text-lg">
                Professional mobile detailing for vehicle interiors and exteriors in Northern New Jersey.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  data-open-quote="Mobile Car Detailing"
                  data-quote-mode="quote"
                  className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Get a Free Quote
                </button>
                <Link
                  href="/gallery"
                  className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
