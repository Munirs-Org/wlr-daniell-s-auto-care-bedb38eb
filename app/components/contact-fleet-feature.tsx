"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ContactFleetFeature() {
  const openQuote = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("wlr:open-quote", {
          detail: { mode: "quote", service: "Fleet detailing" },
        })
      );
    }
  };

  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-center">
          <div className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/contact__features-2__card-image.jpg"
              alt="Work vehicles at a fleet detailing job"
              loading="eager"
              decoding="sync"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Fleet Detailing
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-3xl font-semibold leading-tight text-white"
            >
              Mobile Fleet Detailing
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Share your vehicle count, ZIP code, and detailing needs so we can
              review the job.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openQuote}
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Request a Fleet Quote
              </button>
              <Link
                href="/fleet"
                className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Explore Fleet Detailing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
