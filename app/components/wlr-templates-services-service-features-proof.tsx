import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";

const scopePoints = [
  "Interior detailing for upholstery and cabin surfaces",
  "Exterior detailing for paint and glass",
];

export default function WlrTemplatesServicesServiceFeaturesProof() {
  return (
    <section
      id="service-scope-and-proof"
      aria-labelledby="service-scope-and-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Narrow service-scope column */}
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--primary)]">
              Mobile Car Detailing
            </p>
            <h2
              id="service-scope-and-proof-heading"
              className="mt-2 text-balance text-3xl font-semibold text-white md:text-4xl"
            >
              Detailing for Your Vehicle
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Tell us which areas need attention so we can recommend the right
              service.
            </p>
            <ul className="mt-6 space-y-3">
              {scopePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--primary)]"
                  />
                  <span className="text-base font-normal leading-relaxed text-white">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Wider proof figure */}
          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure className="min-w-0">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
                  <img
                    src="/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp"
                    alt="Pet hair on the Honda interior before detailing"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-semibold text-white">
                  Before
                </figcaption>
              </figure>
              <figure className="min-w-0">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
                  <img
                    src="/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp"
                    alt="Honda interior after pet hair removal"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-semibold text-white">
                  After
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Ruled fleet link across the full row */}
        <div className="mt-6 border-t border-white/10 pt-6">
          <Link
            href="/services/fleet-detailing"
            className="group flex items-center justify-between gap-4 rounded-[var(--radius-md)] px-4 py-4 transition-colors hover:bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <span className="min-w-0">
              <span className="block text-base font-semibold text-white">
                Fleet Detailing
              </span>
              <span className="mt-1 block text-sm font-normal text-[var(--muted-foreground)]">
                Scheduled mobile detailing for company vehicles across Northern
                New Jersey.
              </span>
            </span>
            <ArrowRight
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-[var(--primary)] transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
