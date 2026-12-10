import Link from "next/link";

const pairs = [
  {
    heading: "Honda Interior: Pet Hair Removal",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Pet hair on Honda upholstery before cleaning.",
      caption: "Before: pet hair worked into the upholstery.",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Honda upholstery after pet hair cleanup.",
      caption: "After: upholstery fully cleaned and refreshed.",
    },
  },
  {
    heading: "Jeep Interior: Deep Clean",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Affected area of the Jeep interior before cleaning.",
      caption: "Before: affected area of the Jeep interior.",
    },
    after: {
      src: "/assets/images/06-crawled-jeep-mold-before-b0f84d034cfc.webp",
      alt: "The same area of the Jeep interior after cleaning.",
      caption: "After: the same area, cleaned and restored.",
    },
  },
];

export default function ServicesBeforeAfterPairs() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
          {/* Paired job photos */}
          <div className="grid grid-cols-1 gap-8">
            {pairs.map((pair) => (
              <article key={pair.heading} className="border border-white/10 rounded-[var(--radius-lg)] overflow-hidden bg-card/85 backdrop-blur-sm">
                <h3 className="px-5 pt-5 pb-3 text-lg font-bold text-white">
                  {pair.heading}
                </h3>
                <div className="grid grid-cols-1 gap-4 px-5 pb-5 sm:grid-cols-2">
                  <figure className="min-w-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-[var(--surface)]">
                      <img
                        src={pair.before.src}
                        alt={pair.before.alt}
                        loading="eager"
                        decoding="sync"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-[var(--muted-foreground,#d6d3cb)]">
                      {pair.before.caption}
                    </figcaption>
                  </figure>
                  <figure className="min-w-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] border border-white/10 bg-[var(--surface)]">
                      <img
                        src={pair.after.src}
                        alt={pair.after.alt}
                        loading="eager"
                        decoding="sync"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-2 text-sm text-[var(--muted-foreground,#d6d3cb)]">
                      {pair.after.caption}
                    </figcaption>
                  </figure>
                </div>
              </article>
            ))}
          </div>

          {/* Compact text block */}
          <div className="flex flex-col justify-center gap-4 border border-white/10 rounded-[var(--radius-lg)] bg-card/85 backdrop-blur-sm p-6 h-fit">
            <p className="text-sm font-medium tracking-wide text-neutral-200">
              Documented Results
            </p>
            <h2
              id="before-after-heading"
              className="text-3xl font-bold md:text-4xl text-white text-balance"
            >
              Before and After Interior Detailing
            </h2>
            <p className="text-base font-normal text-[var(--muted-foreground,#d6d3cb)]">
              See the upholstery before and after cleaning on two vehicles.
            </p>
            <div className="mt-2">
              <Link
                href="/gallery"
                className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium whitespace-nowrap shrink-0 text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3472d8]"
              >
                View the Gallery
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
