import Link from "next/link";

const proofImages = [
  {
    slotId: "honda-before",
    src: "/assets/images/about__testimonials__card-image.jpg",
    alt: "Honda interior with visible dog hair before detailing",
    label: "Before",
  },
  {
    slotId: "honda-after",
    src: "/assets/images/about__testimonials__card-image-2.jpg",
    alt: "Honda interior after dog hair removal",
    label: "After",
  },
];

export default function BlogPairedDetailingProof() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="detailing-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        <div className="max-w-prose">
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
            Before and After
          </p>
          <h2
            id="detailing-proof-heading"
            className="mt-3 text-3xl font-bold text-white md:text-4xl"
          >
            Pet Hair Removal in a Honda
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
            See the interior before and after a real detailing job.
          </p>
        </div>

        <figure className="mt-10 min-w-0">
          <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
            {proofImages.map((image) => (
              <div key={image.slotId} className="min-w-0">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-sm font-semibold uppercase tracking-widest text-white">
                  {image.label}
                </figcaption>
              </div>
            ))}
          </div>
        </figure>

        <div className="mt-10">
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View the Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
