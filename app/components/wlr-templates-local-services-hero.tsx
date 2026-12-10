import Link from "next/link";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      aria-labelledby="local-services-hero-heading"
      className="wlr-bg-editorial-rules relative flex min-h-[78svh] w-full items-center overflow-hidden bg-[var(--background)]"
    >
      <img
        src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
        alt="Daniell's Auto Care hero"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Directional left-to-right scrim, stops partway so the vehicle stays clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/25 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="max-w-2xl text-left">
          <p className="text-sm font-medium uppercase tracking-wide text-white/80">
            Daniell&apos;s Auto Care
          </p>
          <h1
            id="local-services-hero-heading"
            className="mt-3 max-w-[18ch] text-balance text-[clamp(2.25rem,5vw,4.25rem)] font-semibold leading-[1.05] text-white"
          >
            Mobile Detailing in Northern NJ
          </h1>
          <p className="mt-4 max-w-[38ch] text-base font-normal leading-relaxed text-white/90">
            Tell us where you&apos;re located and what your vehicle needs.
            We&apos;ll confirm coverage and help you choose a service.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
