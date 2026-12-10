"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServicesFleetFeature() {
  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-8">
          <div>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              For Businesses
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-3xl font-bold text-white md:text-4xl"
            >
              Fleet Detailing in Northern NJ
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
              Tell us how many vehicles you operate, where they&rsquo;re parked,
              and what needs cleaning so we can discuss a service plan.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-open-quote
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(
                      new CustomEvent("wlr:open-quote", {
                        detail: { mode: "quote", service: "Fleet Detailing" },
                      })
                    );
                  }
                }}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                Request a Fleet Quote
              </button>
              <Link
                href="/fleet"
                className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              >
                Explore Fleet Detailing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="min-h-[240px] overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/contact__features-2__card-image.jpg"
              alt="Work vehicles parked at a fleet detailing site."
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
