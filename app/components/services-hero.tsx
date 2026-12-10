import Link from "next/link";

export default function ServicesHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="services-hero-heading"
    >
      <div className="mx-auto flex min-h-[calc(100svh-var(--site-header-height,72px))] max-w-7xl flex-col justify-center px-6 sm:px-8 md:px-12">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Daniell&apos;s Auto Care
          </p>
          <h1
            id="services-hero-heading"
            className="mx-auto mt-4 max-w-[22ch] text-balance text-3xl font-bold leading-tight text-white md:text-5xl"
          >
            Auto Detailing and Paint Protection
          </h1>
          <p className="mx-auto mt-3 max-w-[58ch] text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground,#d6d3cb)]">
            Mobile detailing, paint correction, and finish protection for
            drivers in Northern New Jersey.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground,#ffffff)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none"
            >
              Get a Free Quote
            </button>
            <Link
              href="/gallery"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black focus-visible:outline-none"
            >
              See Before &amp; After
            </Link>
          </div>
        </div>

        <div className="mt-8 w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10">
          <img
            src="/assets/images/services__hero__background.jpg"
            alt="Dark vehicle photographed from the front three-quarter angle"
            loading="eager"
            decoding="sync"
            className="h-auto max-h-[52svh] w-full object-contain md:object-cover"
          />
        </div>
      </div>
    </section>
  );
}
