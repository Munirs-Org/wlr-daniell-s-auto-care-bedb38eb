import Link from "next/link";

const cards = [
  {
    label: "Exterior Detailing",
    href: "/services/exterior-detailing",
    src: "/assets/images/services__product-grid__card-image.jpg",
    alt: "Detailed wheel and clean bodywork",
    wide: true,
  },
  {
    label: "Paint Protection Film",
    href: "/services/paint-protection-film",
    src: "/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp",
    alt: "Close-up of paint protection film at a panel edge",
    wide: false,
  },
  {
    label: "Paint Correction",
    href: "/services/paint-correction",
    src: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Reflections across a corrected paint panel",
    wide: false,
  },
  {
    label: "Window Tinting",
    href: "/services/window-tinting",
    src: "/assets/images/05-crawled-jeep-mold-after-a0e3ce17abd0.webp",
    alt: "Tinted side window and trim",
    wide: false,
  },
];

export default function GalleryServiceFeatures() {
  return (
    <section
      id="service-features"
      aria-labelledby="service-features-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Gallery
          </p>
          <h2
            id="service-features-heading"
            className="mt-2 text-3xl font-bold text-balance text-white"
          >
            Explore Mobile Auto Detailing Gallery
          </h2>
          <p className="mt-3 text-base text-[var(--color-border,#d6d3cb)]">
            Look closely at the paint, glass, and film on real detailing jobs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {cards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white hover:border-white/30"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-black">
                <img
                  src={card.src}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-center gap-2 px-4 py-4">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-white"
                />
                <span className="truncate text-base font-medium text-white underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {card.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
