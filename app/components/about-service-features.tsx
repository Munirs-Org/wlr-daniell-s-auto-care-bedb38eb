import Link from "next/link";

const cards = [
  {
    href: "/services",
    badge: "Exterior",
    title: "Paint Protection Film Detailing",
    copy: "Close attention along body panel edges, where film meets paint and honest reflections tell the story of the work.",
    img: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Close view of paint protection film along a body panel edge",
  },
  {
    href: "/services",
    badge: "Interior",
    title: "Interior Upholstery Care",
    copy: "Detailed seat upholstery and stitching, cleaned and conditioned with neutral color and careful, patient work.",
    img: "/assets/images/02-crawled-hero-9f2b42ba649e.webp",
    alt: "Close view of detailed seat upholstery and stitching",
  },
];

export default function AboutServiceFeatures() {
  return (
    <section
      id="our-story"
      aria-labelledby="our-story-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">Our Story</p>
          <h2
            id="our-story-heading"
            className="mt-2 text-balance text-3xl font-bold text-white md:text-4xl"
          >
            About Daniell&apos;s Auto Care Story
          </h2>
          <p className="mt-4 text-base font-normal text-[var(--color-border,#d6d3cb)]">
            We provide mobile detailing in Northern New Jersey. Tell us what you
            want to address and where the vehicle is so we can discuss the work
            and location requirements before we schedule a visit.
          </p>
        </div>

        <div className="mt-[var(--section-gap,64px)] grid grid-cols-1 items-start gap-[var(--section-gap,64px)] md:grid-cols-2 md:[&>*:nth-child(2)]:mt-16">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group block overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 bg-[var(--color-surface,#171513)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={card.img}
                  alt={card.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-6">
                <span className="mb-1.5 inline-flex max-w-full truncate rounded-full border border-white/10 px-2.5 py-0.5 text-xs font-medium tracking-wide text-[var(--color-border,#d6d3cb)]">
                  {card.badge}
                </span>
                <h3 className="line-clamp-2 text-balance text-xl font-bold text-white">
                  {card.title}
                </h3>
                <p className="mt-2 text-base font-normal text-[var(--color-border,#d6d3cb)]">
                  {card.copy}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
