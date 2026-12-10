import Link from "next/link";

const jobs = [
  {
    title: "Dog Hair Removal in a Honda",
    before: {
      src: "/assets/images/about__testimonials__card-image.jpg",
      alt: "Honda interior before dog hair removal",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-2.jpg",
      alt: "Honda interior after dog hair removal",
    },
  },
  {
    title: "Interior Cleanup in a Jeep",
    before: {
      src: "/assets/images/about__testimonials__card-image-3.jpg",
      alt: "Jeep interior before detailing",
    },
    after: {
      src: "/assets/images/about__testimonials__card-image-4.jpg",
      alt: "Jeep interior after detailing",
    },
  },
];

export default function ServiceAreasBeforeAfterGallery() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="detailing-proof-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Detailing Proof
          </p>
          <h2
            id="detailing-proof-heading"
            className="mt-2 text-3xl font-bold text-white"
          >
            Before and After Detailing
          </h2>
          <p className="mt-3 text-base font-normal text-muted-foreground">
            See two interior jobs: dog hair removal in a Honda and interior
            cleanup in a Jeep.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {jobs.map((job) => (
            <figure
              key={job.title}
              className="rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)] p-4"
            >
              <figcaption className="mb-3 text-sm font-semibold text-white">
                {job.title}
              </figcaption>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Before
                  </p>
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] border border-white/10">
                    <img
                      src={job.before.src}
                      alt={job.before.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    After
                  </p>
                  <div className="aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] border border-white/10">
                    <img
                      src={job.after.src}
                      alt={job.after.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View More Detailing Work
          </Link>
        </div>
      </div>
    </section>
  );
}
