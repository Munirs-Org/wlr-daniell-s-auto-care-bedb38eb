import Link from "next/link";

const pairs = [
  {
    id: "honda",
    title: "Honda Interior: Pet Hair Removal",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Honda interior with dog hair before detailing",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Same Honda interior after pet hair removal",
    },
  },
  {
    id: "jeep",
    title: "Jeep Interior: Full Cleanup",
    before: {
      src: "/assets/images/about__testimonials__card-image-3.jpg",
      alt: "Jeep interior before cleanup",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-4.jpg",
      alt: "Same Jeep interior after cleanup",
    },
  },
];

export default function ServicesBeforeAfterPairs() {
  return (
    <section
      id="job-proof"
      aria-labelledby="job-proof-heading"
      className="wlr-bg-editorial-rules bg-[var(--color-surface-alt)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--color-primary)]">
            Job Proof
          </p>
          <h2
            id="job-proof-heading"
            className="mt-2 text-2xl font-bold text-white md:text-4xl"
          >
            Before and After Interior Detailing
          </h2>
          <p className="mt-3 text-sm font-normal leading-relaxed text-neutral-200">
            See the difference on two real interior jobs.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {pairs.map((pair) => (
            <figure key={pair.id} className="m-0">
              <figcaption className="mb-4 text-sm font-semibold text-white">
                {pair.title}
              </figcaption>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
                    <img
                      src={pair.before.src}
                      alt={pair.before.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-neutral-200">
                    Before
                  </p>
                </div>
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
                    <img
                      src={pair.after.src}
                      alt={pair.after.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">
                    After
                  </p>
                </div>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View the Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
