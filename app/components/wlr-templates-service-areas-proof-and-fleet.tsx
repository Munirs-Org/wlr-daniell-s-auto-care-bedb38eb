import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function WlrTemplatesServiceAreasProofAndFleet() {
  return (
    <section
      id="area-proof-fleet"
      aria-labelledby="area-proof-fleet-heading"
      className="w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Real Results</p>
          <h2
            id="area-proof-fleet-heading"
            className="mt-2 text-balance text-3xl font-bold text-white"
          >
            Before and After
          </h2>
          <p className="mt-3 text-base font-normal text-[var(--muted-foreground)]">
            See how the cabin changed after dog hair removal.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Before and after figure */}
          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2">
              <div className="flex flex-col gap-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-black">
                  <img
                    src="/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp"
                    alt="Honda interior with dog hair before detailing"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="text-sm font-medium text-white">Before</figcaption>
              </div>
              <div className="flex flex-col gap-3">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-black">
                  <img
                    src="/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp"
                    alt="Honda interior after dog hair removal"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="text-sm font-medium text-white">After</figcaption>
              </div>
            </div>
            <div className="border-t border-white/10 px-6 py-5">
              <Link
                href="/gallery"
                className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                View More Detailing Jobs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </figure>

          {/* Fleet card */}
          <Link
            href="/services/fleet-detailing"
            className="group flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <div>
              <p className="text-sm font-medium text-[var(--primary)]">Fleet Detailing</p>
              <h3 className="mt-2 text-balance text-2xl font-bold text-white">
                Detailing for Your Fleet
              </h3>
              <p className="mt-3 text-base font-normal text-[var(--muted-foreground)]">
                We bring professional mobile detailing to company vehicles across Northern New
                Jersey, on a schedule that works for your business.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
              Explore Fleet Detailing
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
