import Link from "next/link";

export default function ServiceAreasFleetFeature() {
  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[1.2fr_1fr] md:gap-10">
          {/* Fleet photograph — left */}
          <div className="relative min-h-[240px] overflow-hidden rounded-[14px] border border-white/10">
            <img
              src="/assets/images/about__features-2__card-image.jpg"
              alt="Work vehicles at a fleet detailing job"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Copy — right */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-neutral-200">
              Fleet Detailing
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Mobile Detailing for Fleets
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal text-[#d6d3cb]">
              Tell us where your vehicles are based and what you need cleaned.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#3472d8]"
                />
                <span className="text-base text-white">
                  Fleet detailing in Northern New Jersey
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-[#3472d8]"
                />
                <span className="text-base text-white">
                  Quotes based on your vehicles and location
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/fleet"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[10px] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8]"
              >
                Explore Fleet Detailing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
