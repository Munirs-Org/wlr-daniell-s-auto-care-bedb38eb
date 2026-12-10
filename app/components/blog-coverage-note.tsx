import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogCoverageNote() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-4xl px-0 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            Coverage
          </p>
          <h2
            id="coverage-heading"
            className="mt-3 text-2xl font-bold text-white md:text-3xl"
          >
            Serving Northern New Jersey
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            Check our service areas or ask whether we can detail at your
            location.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/service-areas"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              View Service Areas
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Ask About Your Location
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
