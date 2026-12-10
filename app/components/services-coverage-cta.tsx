import Link from "next/link";

export default function ServicesCoverageCta() {
  return (
    <section
      id="northern-nj-coverage"
      aria-labelledby="northern-nj-coverage-heading"
      className="w-full bg-[var(--accent)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-5 text-center">
          <span
            aria-hidden="true"
            className="h-px w-16 bg-[#14161a]/40"
          />
          <h2
            id="northern-nj-coverage-heading"
            className="text-balance text-2xl font-bold text-[#14161a] md:text-4xl"
          >
            Mobile Detailing in Northern NJ
          </h2>
          <p className="max-w-[58ch] text-base font-normal leading-relaxed text-[#14161a]/90">
            Check our service areas or contact us to ask about detailing at
            your location.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/service-areas"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              View Service Areas
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/40 bg-transparent px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
