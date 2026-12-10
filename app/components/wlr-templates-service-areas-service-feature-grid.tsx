import Link from "next/link";

const services = [
  {
    label: "Interior and exterior detailing",
    href: "/services/interior-detailing",
    description:
      "Full interior and exterior care, from deep carpet extraction to a hand-finished exterior.",
  },
  {
    label: "Paint correction",
    href: "/services/paint-correction",
    description:
      "Machine polishing that removes swirls, oxidation, and light scratches from the clear coat.",
  },
  {
    label: "Ceramic coating",
    href: "/services/ceramic-coating",
    description:
      "A durable hydrophobic layer that locks in gloss and makes future washes easier.",
  },
  {
    label: "Paint protection film",
    href: "/services/paint-protection-film",
    description:
      "Self-healing film that shields high-impact panels from chips, scratches, and road debris.",
  },
  {
    label: "Window tinting",
    href: "/services/window-tinting",
    description:
      "Quality tint that cuts glare and heat while giving your glass a clean, uniform look.",
  },
];

const fleet = {
  label: "Fleet detailing",
  href: "/fleet",
  description:
    "Scheduled mobile detailing for company cars, trucks, and work vehicles across Northern NJ.",
};

export default function WlrTemplatesServiceAreasServiceFeatureGrid() {
  return (
    <section
      id="local-services"
      aria-labelledby="local-services-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-xs uppercase tracking-wider text-[var(--primary)]">
            Services
          </p>
          <h2
            id="local-services-heading"
            className="mt-3 font-bold text-balance text-3xl text-white"
          >
            Detailing and Vehicle Protection
          </h2>
          <p className="mt-4 font-normal text-base leading-relaxed text-[var(--color-border,#d6d3cb)]">
            Choose the work your vehicle needs, from interior cleaning to paint
            protection.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.label}
              className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)] p-6 transition-colors hover:border-[var(--primary)]/40"
            >
              <div className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                />
                <h3 className="min-w-0 font-semibold text-lg leading-snug text-white">
                  {service.label}
                </h3>
              </div>
              <p className="mt-3 font-normal text-sm leading-relaxed text-[var(--color-border,#d6d3cb)]">
                {service.description}
              </p>
            </article>
          ))}

          <Link
            href={fleet.href}
            className="group min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)] p-6 transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            <div className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-2 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
              />
              <h3 className="min-w-0 font-semibold text-lg leading-snug text-white">
                {fleet.label}
              </h3>
            </div>
            <p className="mt-3 font-normal text-sm leading-relaxed text-[var(--color-border,#d6d3cb)]">
              {fleet.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)]">
              Explore fleet detailing
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                &rarr;
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
