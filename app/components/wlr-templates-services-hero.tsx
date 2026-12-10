import Link from "next/link";

export default function WlrTemplatesServicesHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="wlr-services-hero-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-12">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white">
              Daniell&apos;s Auto Care
            </p>
            <h1
              id="wlr-services-hero-heading"
              className="mt-3 max-w-[15ch] text-balance text-4xl font-bold leading-tight text-white lg:text-6xl"
            >
              Mobile Car Detailing
            </h1>
            <p className="mt-4 max-w-[42ch] text-base font-normal leading-relaxed text-white/80">
              Professional interior and exterior detailing in Northern New
              Jersey.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote="Mobile Car Detailing"
                data-quote-mode="quote"
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Get a Quote
              </button>
              <Link
                href="/services"
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Explore Services
              </Link>
            </div>
          </div>
          <div className="min-w-0">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-lg)] bg-black">
              <img
                src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
                alt="Dark car viewed from the front and side"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
