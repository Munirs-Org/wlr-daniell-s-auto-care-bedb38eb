import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    href: "/services/paint-correction",
    badge: "Paint Correction",
    title: "Restore Depth and Gloss",
    body: "Machine polishing removes swirls and light scratches, then protective coatings lock in a deep, reflective finish that lasts.",
    image: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Light reflected on a detailed vehicle hood",
    wide: true,
  },
  {
    href: "/services/interior-detailing",
    badge: "Interior Detailing",
    title: "Cabins That Feel New",
    body: "Steam cleaning, shampooing, and careful conditioning bring seats, carpets, and trim back to a like-new standard.",
    image: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Close-up of detailed seat upholstery",
    wide: false,
  },
];

export default function ContactServiceFeatures() {
  return (
    <section
      id="service-features"
      aria-labelledby="service-features-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Detailing and Vehicle Protection
          </p>
          <h2
            id="service-features-heading"
            className="mt-2 text-3xl font-semibold leading-tight text-white"
          >
            Detailing and Vehicle Protection
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--muted-foreground,#d6d3cb)]">
            Tell us what you want to clean, restore, or protect.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-8">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 bg-[var(--surface,#171513)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <div
                className={`relative w-full overflow-hidden ${
                  card.wide ? "aspect-[16/9]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <span className="mb-1.5 inline-flex max-w-full items-center rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-white/80">
                  {card.badge}
                </span>
                <h3 className="line-clamp-2 text-balance text-xl font-semibold leading-snug text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-base font-normal leading-relaxed text-[var(--muted-foreground,#d6d3cb)]">
                  {card.body}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-[var(--primary)]">
                  View service
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
