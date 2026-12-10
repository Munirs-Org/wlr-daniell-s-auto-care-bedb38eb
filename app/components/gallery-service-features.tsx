import Link from "next/link";
import { ArrowRight } from "lucide-react";

type FeatureCard = {
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  span?: boolean;
};

const cards: FeatureCard[] = [
  {
    badge: "Exterior Detailing",
    title: "Exterior Finishes",
    description:
      "Hand washes, decontamination and machine polishing that bring paint back to a clean, glossy finish.",
    image: "/assets/images/before-and-after__features__card-image.jpg",
    alt: "Wheel and surrounding body panels after exterior detailing",
    span: true,
  },
  {
    badge: "Paint Correction",
    title: "Paint Care",
    description:
      "Swirl marks, light scratches and oxidation corrected before any protection goes on.",
    image: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Shop light reflected in a vehicle panel after paint correction",
  },
  {
    badge: "Window Tinting",
    title: "Glass and Tint",
    description:
      "Clean, even tint installs with crisp edges and no trapped dust or bubbles.",
    image: "/assets/images/about__features__card-image-3.jpg",
    alt: "Tinted side windows and surrounding trim",
  },
];

export default function GalleryServiceFeatures() {
  return (
    <section
      id="gallery-services"
      aria-labelledby="gallery-services-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            Gallery
          </p>
          <h2
            id="gallery-services-heading"
            className="mt-3 text-3xl font-bold text-white md:text-4xl"
          >
            Explore Mobile Auto Detailing Gallery
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-white/85">
            Look closer at exterior finishes, paint care and window tinting.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-4 [&>*:first-child]:md:col-span-2">
          {cards.map((card) => (
            <Link
              key={card.title}
              href="/services"
              className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-card/85 backdrop-blur-sm transition-colors focus-visible:ring-2 focus-visible:ring-[var(--primary)] hover:border-[var(--primary)]/40"
            >
              <div className="aspect-[4/3] w-full min-h-[160px] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full flex-wrap">
                  <span className="inline-flex items-center rounded-full border border-white/10 bg-transparent px-2.5 py-0.5 text-xs font-medium tracking-wide text-white/85">
                    {card.badge}
                  </span>
                </span>
                <h3 className="line-clamp-2 text-balance text-lg font-semibold text-white group-hover:underline">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">
                  {card.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-[var(--primary)]">
                  View services
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
