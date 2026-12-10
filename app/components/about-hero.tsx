import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="wlr-bg-editorial-rules bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-[var(--section-gap,3rem)] text-center">
          <div className="flex flex-col items-center gap-5">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--muted-foreground)]">
              Mobile Detailing in Northern New Jersey
            </p>
            <h1 className="max-w-[18ch] text-balance text-[clamp(1.75rem,5vw,4rem)] font-bold leading-none">
              About Daniell&rsquo;s Auto Care
            </h1>
            <p className="max-w-[52ch] text-balance text-base font-normal text-[var(--muted-foreground)]">
              Professional mobile auto detailing for personal and fleet vehicles
              across Northern New Jersey.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                data-open-quote="Mobile Auto Detailing"
                data-quote-mode="quote"
                className="inline-flex h-10 items-center rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Get a Quote
              </button>
              <Link
                href="/services"
                className="inline-flex h-10 items-center rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium whitespace-nowrap text-[var(--foreground)] transition-colors hover:bg-white/5 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Explore Services
              </Link>
            </div>
          </div>

          <figure className="w-full">
            <div className="relative aspect-[16/7] w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 bg-[var(--surface,#171513)]">
              <img
                src="/assets/images/about__hero__background.jpg"
                alt="Front three-quarter view of a detailed vehicle"
                loading="eager"
                decoding="sync"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[var(--muted-foreground)]">
              Exterior detailing work on a black vehicle.
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
