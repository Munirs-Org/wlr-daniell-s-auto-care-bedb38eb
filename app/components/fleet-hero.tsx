import Link from "next/link";

export default function FleetHero() {
  return (
    <section
      id="fleet-hero"
      className="wlr-bg-editorial-rules relative w-full bg-[var(--background)]"
      style={{ minHeight: "calc(100svh - var(--site-header-height, 72px))" }}
    >
      <div className="mx-auto flex min-h-full max-w-7xl flex-col items-center px-6 py-[clamp(16px,2.5svh,24px)] md:px-12">
        <div className="grid w-full grid-cols-1 gap-[clamp(16px,2.5svh,24px)] text-center">
          <p className="text-sm font-medium text-white/70">
            Mobile service and dedicated fleet detailing for Northern New Jersey.
          </p>
          <h1 className="mx-auto max-w-[21ch] text-balance text-[clamp(2rem,4.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight text-white">
            Mobile Fleet Detailing in Northern NJ
          </h1>
          <p className="mx-auto max-w-[52ch] text-base font-normal text-white/85">
            On-site interior and exterior detailing for business vehicles in
            Northern New Jersey.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Fleet Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Services
            </Link>
          </div>
        </div>

        <div className="mt-[clamp(16px,2.5svh,24px)] flex w-full flex-1 items-end justify-center bg-black">
          <img
            src="/assets/images/fleet-detailing__hero__background.jpg"
            alt="Front three-quarter view of a detailed work vehicle with reflections across the hood"
            loading="eager"
            decoding="sync"
            width={1600}
            height={900}
            className="h-auto max-h-[52svh] w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
}
