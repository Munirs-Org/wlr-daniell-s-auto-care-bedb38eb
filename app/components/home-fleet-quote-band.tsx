"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function HomeFleetQuoteBand() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", {
        detail: { mode: "quote", service: "Fleet Detailing" },
      })
    );
  };

  return (
    <section
      id="fleet"
      aria-labelledby="fleet-quote-heading"
      className="wlr-bg-editorial-rules bg-[#171513] text-white"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,72px)] md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#d6d3cb]">Fleet Detailing</p>
            <h2
              id="fleet-quote-heading"
              className="mt-2 text-3xl font-semibold text-white"
            >
              Detailing for Your Fleet
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal text-[#d6d3cb]">
              Tell us about your vehicles and location for a mobile fleet
              detailing quote in Northern New Jersey.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openQuote}
              data-open-quote
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] bg-[#3472d8] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[#3472d8]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              Request a Fleet Quote
            </button>
            <Link
              href="/fleet"
              className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              Explore Fleet Detailing
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
