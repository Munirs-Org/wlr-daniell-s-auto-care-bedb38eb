"use client";

import Link from "next/link";

export default function AboutQuoteCta() {
  return (
    <section
      id="closing-quote"
      aria-labelledby="closing-quote-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-[var(--section-gap,64px)]">
          <div>
            <h2
              id="closing-quote-heading"
              className="text-3xl font-bold text-white"
            >
              Ready to Discuss Your Vehicle?
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal text-[var(--color-muted-foreground,#d6d3cb)]">
              Tell us what you&apos;d like cleaned, corrected, or protected.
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
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Quote
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
