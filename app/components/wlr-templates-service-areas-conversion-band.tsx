"use client";

import Link from "next/link";

export default function WlrTemplatesServiceAreasConversionBand() {
  return (
    <section
      aria-labelledby="wlr-templates-service-areas-quote-heading"
      className="w-full border-t border-white/10 bg-[#171513]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0">
            <p className="font-semibold text-xs uppercase tracking-wider text-neutral-200">
              Request a Quote
            </p>
            <h2
              id="wlr-templates-service-areas-quote-heading"
              className="mt-2 font-bold text-balance text-3xl text-white"
            >
              Get a Mobile Detailing Quote
            </h2>
            <p className="mt-3 max-w-xl font-normal text-base leading-relaxed text-[#d6d3cb]">
              Tell us about your vehicle, your location and the service you need.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
                  );
                }
              }}
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#3472d8] px-5 font-medium text-white transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              Get a Quote
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
