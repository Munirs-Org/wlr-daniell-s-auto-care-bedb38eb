"use client";

import Link from "next/link";

export default function WlrTemplatesServicesQuoteCta() {
  return (
    <section
      aria-labelledby="services-quote-heading"
      className="w-full bg-[var(--accent)]"
    >
      <div className="h-px w-full bg-[#171513]/25" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="mb-2 text-sm font-semibold text-[#171513]">
              Mobile Detailing Across Northern NJ
            </p>
            <h2
              id="services-quote-heading"
              className="text-3xl font-bold text-[#171513]"
            >
              Get a Detailing Quote
            </h2>
            <p className="mt-3 max-w-xl text-base font-normal leading-relaxed text-[#171513]">
              Tell us about your vehicle, your location, and the work you need.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "quote" },
                    })
                  );
                }
              }}
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/85 focus-visible:ring-2 focus-visible:ring-[#171513] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Get a Quote
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#171513]/40 px-5 font-medium text-[#171513] transition-colors hover:bg-[#171513]/10 focus-visible:ring-2 focus-visible:ring-[#171513] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--accent)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
