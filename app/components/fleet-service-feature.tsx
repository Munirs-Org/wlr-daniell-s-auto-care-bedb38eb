import Link from "next/link";
import { Check } from "lucide-react";

const keyPoints = [
  "Interior and exterior detailing",
  "Paint and window services",
];

export default function FleetServiceFeature() {
  return (
    <section
      id="fleet-services"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2 className="text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight text-white">
            Explore Mobile Fleet Detailing Northern NJ
          </h2>
          <p className="mt-3 text-base font-normal text-white/85">
            Start with the areas your vehicles need most, from seats and floors
            to paint and glass.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-[1.2fr_1fr] md:gap-8">
          <Link
            href="/services/fleet-detailing"
            className="group block rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none hover:border-[var(--primary)]/40"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="min-w-[120px] overflow-hidden rounded-t-[var(--radius-lg)] md:rounded-l-[var(--radius-lg)] md:rounded-tr-none">
                <img
                  src="/assets/images/services__product-grid__card-image-2.jpg"
                  alt="Detail of vehicle seat upholstery and stitching after interior detailing"
                  loading="eager"
                  decoding="sync"
                  className="h-56 w-full object-cover md:h-full"
                />
              </div>
              <div className="flex min-w-0 flex-col justify-center gap-4 p-6 md:p-8">
                <span className="inline-flex max-w-full items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-white/85">
                  Fleet Detailing
                </span>
                <h3 className="line-clamp-2 text-balance text-xl font-bold leading-snug text-white">
                  Mobile Fleet Detailing in Northern New Jersey
                </h3>
                <p className="text-base font-normal text-white/85">
                  We bring the full detail to your lot, keeping every vehicle in
                  your fleet presentable without pulling it off the road.
                </p>
                <ul className="flex flex-col gap-2">
                  {keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm font-normal text-white/85"
                    >
                      <Check
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-white"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
