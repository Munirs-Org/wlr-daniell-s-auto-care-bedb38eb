import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="wlr-bg-editorial-rules relative bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-center px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="text-center">
          <p className="text-sm font-medium tracking-wide text-[var(--color-primary)]">
            Mobile Detailing in Northern New Jersey
          </p>
          <h1 className="mx-auto mt-4 max-w-[20ch] text-balance text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[1.05]">
            Contact Daniell&apos;s Auto Care
          </h1>
          <p className="mx-auto mt-4 max-w-md text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
            Request a quote for mobile detailing or vehicle protection in
            Northern New Jersey.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Detailing"
              data-quote-mode="quote"
              aria-haspopup="dialog"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Services
            </Link>
          </div>
        </div>

        <div className="mt-10 min-h-[220px] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
          <img
            src="/assets/images/about__hero__background.jpg"
            alt="Daniell's Auto Care hero"
            loading="eager"
            decoding="sync"
            className="h-[clamp(240px,42vh,460px)] w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
