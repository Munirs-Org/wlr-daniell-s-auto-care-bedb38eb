import Link from "next/link";

export default function BlogHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="blog-hero-heading"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center md:px-12">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
          Daniell&apos;s Auto Care
        </p>
        <h1
          id="blog-hero-heading"
          className="mx-auto max-w-[19ch] text-balance text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05] text-white"
        >
          Mobile Auto Detailing Blog
        </h1>
        <p className="mx-auto max-w-[52ch] text-pretty text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
          Learn what detailing includes, how it differs from ceramic coating,
          and what to consider before booking in Northern New Jersey.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Mobile Auto Detailing"
            data-quote-mode="quote"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Get a Quote
          </button>
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View Detailing Services
          </Link>
        </div>
        <div className="mt-2 w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
          <div className="aspect-video max-h-[60svh] w-full">
            <img
              src="/assets/images/blog__hero__background.jpg"
              alt="Front three-quarter view of a dark vehicle showing its hood and side panels"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
