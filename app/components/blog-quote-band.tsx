"use client";

import Link from "next/link";

export default function BlogQuoteBand() {
  const openQuote = () => {
    window.dispatchEvent(
      new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } })
    );
  };

  return (
    <section
      id="quote"
      aria-labelledby="blog-quote-heading"
      className="w-full bg-[var(--primary)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-8">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--primary-foreground)]/80">
              Free Estimates
            </p>
            <h2
              id="blog-quote-heading"
              className="text-3xl font-bold text-[var(--accent-foreground)]"
            >
              Get a Detailing Quote
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--accent-foreground)]/90">
              Share your vehicle type, location and what you want cleaned or
              protected. We come to you across Northern New Jersey.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openQuote}
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Request a Quote
            </button>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] border border-[var(--accent-foreground)]/30 px-5 font-medium text-[var(--accent-foreground)] transition-colors hover:bg-[var(--accent-foreground)]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
