import Link from "next/link";
import { ArrowRight, Car } from "lucide-react";

export default function WlrTemplatesLocalServicesJobProofAndFleet() {
  return (
    <section
      id="job-proof-and-fleet"
      aria-labelledby="job-proof-and-fleet-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Job Proof
          </p>
          <h2
            id="job-proof-and-fleet-heading"
            className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-white"
          >
            Before and After: Interior Detailing
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            See a Honda interior before and after pet hair removal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
              <div className="aspect-[4/3] w-full">
                <img
                  src="/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp"
                  alt="Pet hair on Honda upholstery before detailing"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-3 text-sm font-normal text-[var(--muted-foreground)]">
                Before: pet hair worked deep into the upholstery.
              </figcaption>
            </figure>

            <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
              <div className="aspect-[4/3] w-full">
                <img
                  src="/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp"
                  alt="Honda upholstery after pet hair removal"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-white/10 px-4 py-3 text-sm font-normal text-[var(--muted-foreground)]">
                After: the same interior following a full detail.
              </figcaption>
            </figure>
          </div>

          <div className="flex flex-col gap-6">
            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]/15">
                <Car className="h-5 w-5 text-[var(--primary)]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">
                Fleet Detailing
              </h3>
              <p className="mt-2 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                We bring the same interior and exterior care to company cars,
                vans, and small fleets across Northern New Jersey, on your
                schedule and at your location.
              </p>
              <Link
                href="/services/fleet-detailing"
                className="mt-4 inline-flex items-center gap-2 rounded-[var(--radius-md)] bg-[var(--primary)] px-5 h-10 font-medium whitespace-nowrap shrink-0 text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
              >
                Fleet Detailing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
            >
              See More Jobs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
