import Link from "next/link";
import { Check } from "lucide-react";

type ServiceCard = {
  title: string;
  description: string;
  highlights: string[];
  href: string;
};

const services: ServiceCard[] = [
  {
    title: "Ceramic Coating",
    description:
      "A durable hydrophobic layer that locks in gloss and shields your paint from the elements.",
    highlights: ["Years of protection", "Easier washes", "Deep, lasting gloss"],
    href: "/services/ceramic-coating",
  },
  {
    title: "Paint Correction",
    description:
      "Machine polishing that removes swirls, oxidation, and light scratches from the clear coat.",
    highlights: ["Swirl removal", "Restored clarity", "Prep for coating"],
    href: "/services/paint-correction",
  },
  {
    title: "Paint Protection Film",
    description:
      "Self-healing film applied to high-impact panels to guard against chips and road debris.",
    highlights: ["Chip resistance", "Self-healing surface", "Invisible finish"],
    href: "/services/paint-protection-film",
  },
  {
    title: "Interior Detailing",
    description:
      "A full cabin reset with deep extraction, steam cleaning, and conditioned surfaces.",
    highlights: ["Shampoo and extraction", "Leather conditioning", "Odor treatment"],
    href: "/services/interior-detailing",
  },
  {
    title: "Fleet Detailing",
    description:
      "Scheduled mobile detailing that keeps company vehicles clean and presentable on site.",
    highlights: ["On-site service", "Flexible scheduling", "Consistent results"],
    href: "/services/fleet-detailing",
  },
];

export default function WlrTemplatesLocalServicesServiceFeatureGrid() {
  return (
    <section
      id="detailing-services"
      aria-labelledby="detailing-services-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Detailing and Protection Services
          </p>
          <h2
            id="detailing-services-heading"
            className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-white"
          >
            Detailing and Protection Services
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-white/70">
            Choose the service that fits your vehicle&apos;s condition and what
            you want to protect.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.title}
              href={service.href}
              className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <h3 className="text-lg font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-2 text-base font-normal leading-relaxed text-white/70">
                {service.description}
              </p>
              <ul className="mt-4 space-y-2">
                {service.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2 text-sm font-normal text-white/80"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-5 text-sm font-medium text-[var(--primary)]">
                Learn more
                <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
