import Link from "next/link";

type ServiceCard = {
  title: string;
  href: string;
  description: string;
  details: string[];
};

const services: ServiceCard[] = [
  {
    title: "Car Detailing",
    href: "/services/car-detailing",
    description:
      "A full interior and exterior reset for your daily driver, done at your driveway.",
    details: ["Interior and exterior", "Mobile service", "All vehicle sizes"],
  },
  {
    title: "Ceramic Coating",
    href: "/services/ceramic-coating",
    description:
      "A durable protective layer that keeps paint glossier and easier to clean.",
    details: ["Long-term protection", "Hydrophobic finish", "UV resistance"],
  },
  {
    title: "Exterior Detailing",
    href: "/services/exterior-detailing",
    description:
      "Hand wash, decontamination, and paint-safe drying for a clean, streak-free finish.",
    details: ["Hand wash", "Wheel and tire care", "Trim dressing"],
  },
  {
    title: "Fleet Detailing",
    href: "/services/fleet-detailing",
    description:
      "Scheduled detailing for work trucks and company vehicles across Northern NJ.",
    details: ["On-site service", "Flexible scheduling", "Multi-vehicle plans"],
  },
  {
    title: "Interior Detailing",
    href: "/services/interior-detailing",
    description:
      "Deep cleaning for carpets, seats, and crevices, including pet hair removal.",
    details: ["Shampoo extraction", "Pet hair removal", "Leather care"],
  },
  {
    title: "Paint Correction",
    href: "/services/paint-correction",
    description:
      "Machine polishing that reduces swirl marks and restores depth to dull paint.",
    details: ["Swirl reduction", "Multi-stage polish", "Gloss restoration"],
  },
];

export default function WlrTemplatesLocalServicesServiceCardGrid() {
  return (
    <section
      id="local-service-options"
      aria-labelledby="local-service-options-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="local-service-options-heading"
            className="font-montserrat text-2xl font-bold leading-tight text-white md:text-3xl"
          >
            Choose Your Detailing Service
          </h2>
          <p className="mt-3 font-montserrat text-sm font-normal leading-relaxed text-muted-foreground">
            Pick the service that fits your vehicle and we bring the work to
            you, anywhere in our Northern New Jersey coverage area.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              aria-label={service.title}
              className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)] p-6 transition-colors hover:border-[var(--color-primary)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
            >
              <span
                aria-hidden="true"
                className="mb-1.5 inline-flex max-w-full items-center gap-2 truncate text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
                Mobile Detailing
              </span>
              <h3 className="min-w-0 font-montserrat text-lg font-semibold leading-snug text-white line-clamp-2 text-balance">
                {service.title}
              </h3>
              <p className="mt-2 font-montserrat text-sm font-normal leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2">
                {service.details.map((detail) => (
                  <li
                    key={detail}
                    className="flex items-center gap-2 font-montserrat text-sm font-normal text-white/90"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                    />
                    {detail}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-5 font-montserrat text-sm font-semibold text-[var(--color-primary)] transition-colors group-hover:text-white">
                View Details
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 font-montserrat text-sm font-normal leading-relaxed text-muted-foreground">
          We serve Basking Ridge, Belleville, Bernardsville, Bloomfield,
          Chatham, Clifton, Englewood Cliffs, Florham Park, Franklin Lakes, and
          Kearny, plus surrounding Northern New Jersey communities.
        </p>
        <Link
          href="/service-areas"
          className="mt-2 inline-flex items-center gap-1 font-montserrat text-sm font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          Service Areas
        </Link>
      </div>
    </section>
  );
}
