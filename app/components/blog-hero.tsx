import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      id="blog-hero"
      aria-labelledby="blog-hero-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-[var(--color-muted-foreground,#d6d3cb)]">
            Daniell&apos;s Auto Care
          </p>
          <h1
            id="blog-hero-heading"
            className="text-balance text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] text-white"
          >
            Mobile Auto <br className="hidden md:block" />
            Detailing Blog
          </h1>
          <p className="mx-auto max-w-prose text-pretty text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
            Practical guides to detailing, paint protection, and interior care
            for drivers in Northern New Jersey.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Detailing Services
            </Link>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10">
          <div className="aspect-[16/7] w-full">
            <img
              src="/assets/images/services__hero__background.jpg"
              alt="Front three-quarter view of a detailed vehicle with reflections across the hood"
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
