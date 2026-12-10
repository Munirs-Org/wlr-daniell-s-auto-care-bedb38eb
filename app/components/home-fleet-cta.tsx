"use client";

import Link from "next/link";

export default function HomeFleetCta() {
  return (
    <section
      aria-labelledby="home-fleet-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <h2
              id="home-fleet-heading"
              className="text-3xl font-bold tracking-tight text-[#14161a]"
            >
              Detailing for Your Fleet
            </h2>
            <p className="mt-3 text-base font-normal text-[#14161a]/80">
              Tell us how many vehicles you manage and where they&rsquo;re
              based, and we&rsquo;ll build a mobile schedule around them.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="quote"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(
                    new CustomEvent("wlr:open-quote", {
                      detail: { mode: "quote" },
                    })
                  );
                }
              }}
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Fleet Quote
            </button>
            <Link
              href="/fleet"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/30 px-5 font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              See Fleet Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
