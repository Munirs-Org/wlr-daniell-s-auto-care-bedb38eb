import Link from "next/link";
import { ArrowRight } from "lucide-react";

const photos = [
  {
    label: "Before",
    src: "/assets/images/about__testimonials__card-image.jpg",
    alt: "Honda interior with visible pet hair before detailing",
  },
  {
    label: "After",
    src: "/assets/images/about__testimonials__card-image-2.jpg",
    alt: "Honda interior after pet hair removal",
  },
];

export default function ContactProofPair() {
  return (
    <section
      id="detailing-results"
      aria-labelledby="detailing-results-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[var(--primary)]">
            Before and After
          </p>
          <h2
            id="detailing-results-heading"
            className="mt-2 text-2xl font-bold text-white md:text-3xl"
          >
            See the Detailing Results
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--muted-foreground,#d6d3cb)]">
            Compare a Honda interior before and after pet hair removal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.label} className="min-w-0">
              <figcaption className="mb-2 text-sm font-medium tracking-wide text-white">
                {photo.label}
              </figcaption>
              <div className="overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 bg-[var(--surface,#171513)]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] rounded-[var(--radius-sm,6px)]"
          >
            View Before and After Photos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
