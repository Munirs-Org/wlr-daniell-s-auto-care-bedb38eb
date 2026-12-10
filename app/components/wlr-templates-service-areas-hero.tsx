import Link from "next/link";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative bg-[var(--background)] text-[var(--foreground)]"
      style={{ paddingTop: "clamp(40px, 3.75vw, 72px)", paddingBottom: "clamp(40px, 3.75vw, 72px)" }}
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-6 text-center lg:px-10">
        <p className="text-sm font-medium text-[var(--muted-foreground)]">
          Mobile Detailing Service Area
        </p>
        <h1 className="mx-auto max-w-[24ch] text-balance text-[clamp(1.75rem,3.6vw,3.5rem)] font-bold leading-tight text-white">
          Mobile Detailing in Northern NJ
        </h1>
        <p className="mx-auto max-w-[55ch] text-pretty text-base font-normal text-[var(--muted-foreground)]">
          Daniell&apos;s Auto Care brings mobile detailing to homes and businesses across
          Northern New Jersey.
        </p>
        <div className="mx-auto flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Mobile Detailing"
            data-quote-mode="quote"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-bold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Get a Quote
          </button>
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium text-[var(--foreground)] transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Explore Services
          </Link>
        </div>
        <div className="mx-auto mt-2 w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
          <div className="relative aspect-[16/9] w-full">
            <img
              src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
              alt="Front three-quarter view of a vehicle, showing the headlamp and hood reflections"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
