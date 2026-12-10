import Link from "next/link";

const pairs = [
  {
    id: "honda",
    title: "Honda Interior: Pet Hair Removal",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Honda interior with visible pet hair before detailing",
      caption: "Before: embedded pet hair across the seats and carpet.",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Honda interior after pet hair removal",
      caption: "After: hair lifted, upholstery shampooed, and surfaces conditioned.",
    },
  },
  {
    id: "jeep",
    title: "Jeep Interior: Mold Treatment",
    before: {
      src: "/assets/images/06-crawled-jeep-mold-before-b0f84d034cfc.webp",
      alt: "Jeep interior with visible mold before detailing",
      caption: "Before: visible mold growth on interior surfaces.",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Jeep interior after detailing",
      caption: "After: interior deep cleaned, sanitized, and fully dried.",
    },
  },
];

export default function BlogPairedJobProof() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="before-after-heading" className="text-3xl font-bold text-white">
          Interior Detailing Before and After
        </h2>
        <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-muted-foreground">
          Compare two documented jobs: a Honda with embedded pet hair and a Jeep interior with visible mold.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {pairs.map((pair) => (
            <figure key={pair.id} className="flex flex-col gap-6">
              <figcaption className="text-sm font-medium text-white">{pair.title}</figcaption>
              <div className="grid grid-cols-1 gap-6">
                <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
                  <div className="aspect-[4/3] w-full">
                    <img
                      src={pair.before.src}
                      alt={pair.before.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-muted-foreground">
                    {pair.before.caption}
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
                  <div className="aspect-[4/3] w-full">
                    <img
                      src={pair.after.src}
                      alt={pair.after.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-white/10 px-4 py-3 text-sm text-muted-foreground">
                    {pair.after.caption}
                  </figcaption>
                </figure>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            See More Before and After Photos
          </Link>
        </div>
      </div>
    </section>
  );
}
