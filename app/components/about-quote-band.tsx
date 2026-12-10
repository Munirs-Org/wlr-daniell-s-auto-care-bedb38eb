import Link from "next/link";

export default function AboutQuoteBand() {
  return (
    <section
      aria-labelledby="about-quote-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--accent)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
          <div className="min-w-0">
            <h2
              id="about-quote-heading"
              className="text-balance text-3xl font-bold leading-tight text-[#14161a] md:text-4xl"
            >
              What Does Your Vehicle Need?
            </h2>
            <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-[#14161a]">
              Tell us about your vehicle, the work you want done, and your
              location.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Get a Free Quote
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
