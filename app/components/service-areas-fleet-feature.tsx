import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function ServiceAreasFleetFeature() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--color-surface)] py-[clamp(40px,3.75vw,72px)]"
      aria-labelledby="fleet-detailing-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
          <div className="relative min-h-[240px] min-w-[120px] overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/contact__features-2__card-image.jpg"
              alt="Work vehicles parked at a fleet detailing site"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Fleet Services
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-3xl font-semibold text-white md:text-4xl"
            >
              Mobile Fleet Detailing
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-white/70">
              Have multiple vehicles at one site? Share your fleet size and
              location so we can discuss service options.
            </p>
            <Link
              href="/fleet"
              className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 h-10 font-medium whitespace-nowrap shrink-0 text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-surface)]"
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
