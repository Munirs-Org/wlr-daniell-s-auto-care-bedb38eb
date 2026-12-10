import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Interior Detailing",
    href: "/services/interior-detailing",
    image: "/assets/images/about__features__card-image.jpg",
    alt: "Clean seat upholstery after interior detailing",
    copy: "Vacuuming, shampooing, and steam cleaning that clears cabins of dirt, stains, and odors so every seat in the fleet is ready for the workday.",
    points: ["Deep carpet and upholstery care", "Odor and stain removal"],
  },
  {
    number: "02",
    title: "Exterior Detailing",
    href: "/services/exterior-detailing",
    image: "/assets/images/about__features__card-image-3.jpg",
    alt: "Clean side glass and window trim",
    copy: "Hand washing, glass care, and trim restoration that keeps company vehicles looking professional on every job site and street.",
    points: ["Hand wash and dry", "Glass and trim finishing"],
  },
  {
    number: "03",
    title: "Paint Correction",
    href: "/services/paint-correction",
    image: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Reflections across a vehicle panel after paint correction",
    copy: "Machine polishing that removes swirls and light scratches, restoring gloss and protecting the value of your work vehicles.",
    points: ["Swirl and scratch removal", "Gloss restoration"],
  },
];

export default function FleetRuledServiceGrid() {
  return (
    <section
      id="fleet-services"
      aria-labelledby="fleet-services-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Fleet Services
          </p>
          <h2
            id="fleet-services-heading"
            className="mt-2 text-balance text-3xl font-bold text-white"
          >
            Explore Mobile Fleet Detailing Northern NJ
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
            Choose the work each vehicle needs, from cabin cleaning to paint
            correction.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {services.map((service, i) => (
            <article
              key={service.number}
              className={`min-w-0 border-white/10 pt-8 ${
                i > 0 ? "md:border-l md:pl-8" : ""
              } border-t md:border-t-0`}
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface,#171513)]">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-6 text-sm font-semibold tabular-nums text-[var(--primary)]">
                {service.number}
              </p>
              <h3 className="mt-1.5 text-balance text-xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-3 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
                {service.copy}
              </p>
              <ul className="mt-4 space-y-2">
                {service.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-white"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--primary)]"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View All Detailing Services
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
