import Link from "next/link";

export default function BlogFleetEditorialCallout() {
  return (
    <section
      aria-labelledby="blog-fleet-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-6xl px-0 md:px-6">
          <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-[1fr_2fr] md:gap-8">
            <div aria-hidden="true" className="hidden md:block" />
            <Link
              href="/fleet"
              className="group block min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[#171513]/85 p-8 backdrop-blur-sm transition-colors hover:border-[var(--color-primary)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] md:p-10"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
                For Businesses
              </p>
              <h2
                id="blog-fleet-heading"
                className="mt-3 text-3xl font-bold text-white"
              >
                Mobile Fleet Detailing
              </h2>
              <p className="mt-4 text-base font-normal leading-relaxed text-[#d6d3cb]">
                Tell us how many vehicles you manage, where they park and which
                surfaces need attention.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white">
                Explore Fleet Detailing
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
