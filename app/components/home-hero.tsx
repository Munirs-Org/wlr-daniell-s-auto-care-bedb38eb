import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative bg-[var(--background)]"
      style={{ minHeight: "calc(100svh - var(--site-header-height, 72px))" }}
      aria-labelledby="home-hero-heading"
    >
      <div className="mx-auto flex min-h-full w-full max-w-7xl flex-col justify-between px-6 py-[clamp(40px,3.75vw,72px)] sm:px-8 lg:px-12">
        <div className="flex flex-1 flex-col items-center justify-center gap-6 text-center">
          <p className="text-sm font-medium text-[var(--color-muted-foreground,theme(colors.neutral.400))]">
            Mobile Detailing &middot; Northern New Jersey
          </p>
          <h1
            id="home-hero-heading"
            className="mx-auto max-w-[22ch] text-balance text-[clamp(1.875rem,4vw,4rem)] font-semibold leading-[1.08] tracking-tight text-white"
          >
            Mobile Auto Detailing in Basking Ridge
          </h1>
          <p className="mx-auto max-w-[58ch] text-pretty text-base font-normal leading-relaxed text-neutral-300">
            We serve Northern New Jersey and confirm which detailing, paint
            protection, and tint services can be done at your location.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/15 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Services
            </Link>
          </div>
        </div>

        <div className="mt-8 w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10">
          <img
            src="/assets/images/01-crawled-og-84b7b72f414a.webp"
            alt="Front three-quarter view of a detailed vehicle"
            loading="eager"
            decoding="sync"
            className="aspect-[16/7] w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
