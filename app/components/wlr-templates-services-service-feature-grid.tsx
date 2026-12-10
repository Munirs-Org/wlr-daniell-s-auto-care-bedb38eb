import Link from "next/link";

type Feature = {
  label: string;
  title: string;
  points: string[];
  href: string;
};

const features: Feature[] = [
  {
    label: "Exterior Detailing",
    title: "Exterior Detailing",
    points: [
      "Hand wash and full decontamination",
      "Clay bar treatment for bonded grime",
      "Sealed, glossy finish that lasts",
    ],
    href: "/services/exterior-detailing",
  },
  {
    label: "Paint Protection",
    title: "Paint Protection",
    points: [
      "Ceramic coating for long-term gloss",
      "Paint correction to remove swirls",
      "Paint protection film for high-wear areas",
    ],
    href: "/services/ceramic-coating",
  },
  {
    label: "Interior Detailing",
    title: "Interior Detailing",
    points: [
      "Deep carpet and seat extraction",
      "Leather cleaning and conditioning",
      "Pet hair and odor removal",
    ],
    href: "/services/interior-detailing",
  },
];

export default function WlrTemplatesServicesServiceFeatureGrid() {
  return (
    <section
      id="service-features"
      aria-labelledby="service-features-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="service-features-heading"
          className="text-3xl font-bold text-white"
        >
          Explore Car Detailing
        </h2>
        <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-white/80">
          Tell us which surfaces need attention and what you want to improve.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="group flex h-full flex-col rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <span className="mb-1.5 inline-flex max-w-full flex-wrap rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-white/80">
                {feature.label}
              </span>
              <h3 className="text-xl font-semibold text-white">
                {feature.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {feature.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-base font-normal leading-relaxed text-white/80"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                    />
                    <span className="min-w-0">{point}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
