import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasServiceFeatureGrid() {
  return (
    <section
      id="detailing-services"
      aria-labelledby="service-areas-features-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">
            Service Areas
          </p>
          <h2
            id="service-areas-features-heading"
            className="mt-2 text-balance text-3xl font-bold text-white md:text-4xl"
          >
            Explore Mobile Auto Detailing Service Areas
          </h2>
          <p className="mt-3 text-base font-normal text-[var(--color-muted-foreground,#d6d3cb)]">
            Start with the service your vehicle needs. We can confirm which
            options are available at your location in Northern New Jersey.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/services"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View All Services
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Request a Quote
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 border-t border-white/10 pt-10">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
