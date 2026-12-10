"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesLocalServicesCta() {
  return (
    <section
      aria-labelledby="local-services-quote-heading"
      className="w-full bg-[var(--primary)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="rounded-[var(--radius-lg)] border border-white/10 bg-[#14161a] px-6 py-12 md:px-12 md:py-16">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[1fr_auto]">
            <div className="max-w-2xl">
              <h2
                id="local-services-quote-heading"
                className="font-montserrat text-2xl font-bold leading-tight text-white md:text-3xl"
              >
                Request a Detailing Quote
              </h2>
              <p className="mt-3 font-montserrat text-base font-normal leading-relaxed text-white/80">
                Tell us about your vehicle, your location and the work you need.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-montserrat text-sm font-semibold text-white transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a]"
              >
                Get a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/20 bg-transparent px-5 font-montserrat text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14161a]"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
