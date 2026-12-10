import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="home-hero-heading"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 md:px-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Mobile Detailing
          </p>
          <h1
            id="home-hero-heading"
            className="mx-auto max-w-[24ch] text-balance text-[clamp(1.65rem,4vw,3.5rem)] font-bold leading-[1.08] text-white"
          >
            Mobile Auto Detailing in Basking Ridge
          </h1>
          <p className="mx-auto max-w-[60ch] text-pretty text-base font-normal text-[var(--muted-foreground,#d6d3cb)]">
            Serving Northern New Jersey. Tell us where your vehicle is parked
            and we&rsquo;ll confirm which services we can perform there.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground,#ffffff)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Services
            </Link>
          </div>
        </div>
        <div
          role="img"
          aria-label="Studio-lit dark vehicle finish with a soft highlight sweep across the panel"
          className="relative min-h-[220px] w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 bg-[radial-gradient(120%_140%_at_20%_0%,var(--primary,#8a6d3b)_0%,transparent_55%),radial-gradient(90%_120%_at_85%_100%,rgba(255,255,255,0.08)_0%,transparent_60%)] md:min-h-[320px]"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,0.45)_100%)]" />
        </div>
      </div>
    </section>
  );
}
