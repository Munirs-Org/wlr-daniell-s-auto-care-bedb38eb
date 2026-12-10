import Link from "next/link";

export default function AboutHero() {
  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-heading"
      className="wlr-bg-editorial-rules relative w-full bg-[var(--background)]"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-[clamp(40px,3.75vw,80px)] text-center md:px-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Mobile Detailing in Northern New Jersey
        </p>
        <h1
          id="about-hero-heading"
          className="mx-auto mt-4 max-w-[18ch] text-balance text-[clamp(2rem,4.8vw,4rem)] font-bold leading-[1.02] tracking-tight text-white"
        >
          About Daniell&rsquo;s Auto Care
        </h1>
        <p className="mx-auto mt-5 max-w-[42ch] text-pretty text-base font-normal leading-relaxed text-white/80">
          Mobile auto detailing in Northern New Jersey, from interior and
          exterior care to paint correction and ceramic coating.
        </p>
        <div className="mt-8 flex w-full min-w-0 flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="About Daniell's Auto Care"
            data-quote-mode="quote"
            className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-6 text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Get a Free Quote
          </button>
          <Link
            href="/services"
            className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-6 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Explore Services
          </Link>
        </div>

        <div
          aria-hidden="true"
          className="mt-10 h-px w-full max-w-3xl bg-white/15"
        />

        <figure className="mt-10 w-full min-w-0">
          <div className="relative mx-auto aspect-[16/9] w-full max-w-5xl overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <img
              src="/assets/images/about__hero__background.jpg"
              alt="Dark vehicle viewed from the front three-quarter angle"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
          <figcaption className="mt-3 text-sm text-white/60">
            Exterior detailing work on a black vehicle.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
