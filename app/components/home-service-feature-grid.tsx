import Link from "next/link";
import { ArrowRight } from "lucide-react";

type ServiceCard = {
  index: string;
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
  wide?: boolean;
};

const cards: ServiceCard[] = [
  {
    index: "01",
    title: "Exterior Detailing",
    description:
      "Hand wash, decontamination, and protective finishing that restores gloss and keeps paint looking freshly maintained.",
    href: "/services/exterior-detailing",
    image: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Freshly detailed vehicle exterior with deep gloss finish",
  },
  {
    index: "02",
    title: "Interior Detailing",
    description:
      "Deep interior cleaning that lifts pet hair, stains, and everyday buildup from upholstery, carpet, and trim.",
    href: "/services/interior-detailing",
    image: "/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp",
    alt: "Car interior after a professional interior detail",
  },
  {
    index: "03",
    title: "Paint Correction",
    description:
      "Machine polishing that removes swirl marks, oxidation, and light scratches to bring back true paint clarity.",
    href: "/services/paint-correction",
    image: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Vehicle paint surface before correction work",
  },
  {
    index: "04",
    title: "Ceramic Coating",
    description:
      "Long-lasting ceramic protection that locks in gloss and shields paint from the elements season after season.",
    href: "/services/ceramic-coating",
    image: "/assets/images/05-crawled-jeep-mold-after-a0e3ce17abd0.webp",
    alt: "Protected vehicle surface after ceramic coating",
  },
  {
    index: "05",
    title: "Upholstery and Interior Restoration",
    description:
      "From embedded pet hair to mold and deep-set odors, our mobile interior restoration brings seats and carpet back to a like-new condition at your driveway.",
    href: "/services/interior-detailing",
    image: "/assets/images/06-crawled-jeep-mold-before-b0f84d034cfc.webp",
    alt: "Vehicle upholstery before deep interior restoration",
    wide: true,
  },
];

export default function HomeServiceFeatureGrid() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <style>{`
        body:has(#services-heading) footer p.mt-4[class~="max-w-[28ch]"],
        body:has(#services-heading) footer nav:is([aria-label="Services"], [aria-label="Service Areas"], [aria-label="Company"]) ul a {
          color: #ffffff;
        }
      `}</style>
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="text-balance text-3xl font-semibold text-white"
          >
            Explore Mobile Auto Detailing In Basking Ridge
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--color-border)]">
            Choose the care your vehicle needs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-4 [&>*:last-child]:md:col-span-2">
          {cards.map((card) => (
            <article
              key={card.index}
              className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)] transition-colors hover:border-primary/40 ${
                card.wide ? "md:flex-row" : ""
              }`}
            >
              <Link
                href={card.href}
                aria-label={card.title}
                className="absolute inset-0 z-0 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span className="sr-only">{card.title}</span>
              </Link>
              <div
                className={`relative min-h-[180px] w-full overflow-hidden ${
                  card.wide ? "md:min-h-[220px] md:w-1/2" : ""
                }`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                className={`flex min-w-0 flex-1 flex-col p-6 ${
                  card.wide ? "md:justify-center" : ""
                }`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium tabular-nums text-[var(--color-primary)]">
                    {card.index}
                  </span>
                </div>
                <h3 className="mt-1.5 line-clamp-2 text-balance text-xl font-semibold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-base font-normal leading-relaxed text-white">
                  {card.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                  Learn more
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View All Services
            <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
