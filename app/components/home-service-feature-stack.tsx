import Link from "next/link";

type ServiceCard = {
  title: string;
  description: string;
  href: string;
  image: string;
  alt: string;
};

const cards: ServiceCard[] = [
  {
    title: "Exterior Detailing",
    description:
      "Hand wash, decontamination, and machine finishing that leave every panel clean, glossy, and protected.",
    href: "/services/exterior-detailing",
    image: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Clean exterior panels after detailing",
  },
  {
    title: "Paint Protection Film",
    description:
      "Self-healing film fitted to high-impact panels to guard against chips, scratches, and road debris.",
    href: "/services/paint-protection-film",
    image: "/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp",
    alt: "Paint protection film being fitted to a vehicle panel",
  },
  {
    title: "Paint Correction",
    description:
      "Multi-stage polishing that removes swirls and oxidation so dark paint reflects clean, even light.",
    href: "/services/paint-correction",
    image: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Shop light reflected in corrected dark paint",
  },
  {
    title: "Window Tinting",
    description:
      "Precision-cut tint that cuts glare and heat while giving your vehicle a sharp, finished look.",
    href: "/services/window-tinting",
    image: "/assets/images/05-crawled-jeep-mold-after-a0e3ce17abd0.webp",
    alt: "Tinted side windows on a dark vehicle",
  },
];

export default function HomeServiceFeatureStack() {
  return (
    <section
      id="home-services"
      aria-labelledby="home-services-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Mobile Detailing
          </p>
          <h2
            id="home-services-heading"
            className="mt-2 text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white"
          >
            Explore Mobile Auto Detailing In Basking Ridge
          </h2>
          <p className="mt-3 text-base text-[var(--muted-foreground)]">
            We come to your home or workplace across Northern New Jersey with
            everything needed for a full detail on the spot.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {cards.map((card, index) => {
            const imageRight = index % 2 === 1;
            return (
              <article
                key={card.title}
                className="group relative h-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] transition-colors hover:border-[var(--primary)]/40"
              >
                <Link
                  href={card.href}
                  className="flex h-full flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:flex-row"
                >
                  <div
                    className={`min-h-[200px] w-full shrink-0 overflow-hidden md:w-2/5 ${
                      imageRight ? "md:order-2" : "md:order-1"
                    }`}
                  >
                    <img
                      src={card.image}
                      alt={card.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <div
                    className={`flex min-w-0 flex-1 flex-col justify-center gap-2 p-6 ${
                      imageRight ? "md:order-1" : "md:order-2"
                    }`}
                  >
                    <h3 className="text-balance text-xl font-semibold text-white underline-offset-4 group-hover:underline group-focus-visible:underline">
                      {card.title}
                    </h3>
                    <p className="text-base leading-relaxed text-[var(--muted-foreground)]">
                      {card.description}
                    </p>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}
