import Link from "next/link";

export default function ServiceAreasHero() {
  return (
    <section className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-6 text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-[var(--primary)]">
            Mobile Detailing Across Northern New Jersey
          </p>
          <h1 className="max-w-[21ch] text-balance text-4xl font-semibold leading-tight text-white md:text-6xl">
            Mobile Auto Detailing Service Areas
          </h1>
          <p className="max-w-[60ch] text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Daniell&apos;s Auto Care serves Northern New Jersey. Share your ZIP
            code and requested service to confirm on-site availability.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--surface)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Explore Services
            </Link>
          </div>
          <div className="mt-4 w-full">
            <div className="relative w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
              <img
                src="/assets/images/service-areas__hero__background.jpg"
                alt="Front three-quarter view of a detailed vehicle"
                width={1600}
                height={900}
                loading="eager"
                decoding="sync"
                className="h-auto max-h-[62svh] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
