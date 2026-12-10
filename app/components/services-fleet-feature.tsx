import Link from "next/link";

const highlights = [
  "Interior and exterior detailing",
  "On-site availability by location",
];

export default function ServicesFleetFeature() {
  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center md:gap-10">
          {/* Image left on desktop; copy first in mobile reading order */}
          <div className="order-2 md:order-1">
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
              <img
                src="/assets/images/about__features-2__card-image.jpg"
                alt="Work vehicles at an on-site fleet detailing job"
                loading="eager"
                decoding="sync"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="text-sm font-semibold text-[var(--primary)]">
              Fleet Detailing
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-2xl font-bold text-white md:text-4xl"
            >
              Detailing for Work Vehicles
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Tell us how many vehicles you run and where they&rsquo;re parked
              so we can discuss on-site fleet detailing.
            </p>
            <ul className="mt-6 space-y-3">
              {highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-base text-white"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  {point}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/fleet"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] motion-reduce:transition-none"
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
