import Link from "next/link";
import { ArrowRight } from "lucide-react";

const pair = [
  {
    slot: "Before",
    src: "/assets/images/about__testimonials__card-image.jpg",
    alt: "Pet hair visible in the Honda interior",
    caption: "Before: pet hair and debris across the Honda interior.",
  },
  {
    slot: "After",
    src: "/assets/images/about__testimonials__card-image-2.jpg",
    alt: "The same Honda interior after pet hair removal",
    caption: "After: the same interior fully detailed and refreshed.",
  },
];

export default function ContactBeforeAfter() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="detailing-proof-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="detailing-proof-heading"
          className="text-3xl font-semibold leading-tight text-white"
        >
          Before and After Detailing
        </h2>
        <p className="mt-3 max-w-[65ch] text-base font-normal text-[var(--color-muted,#d6d3cb)]">
          See a Honda interior before and after pet hair removal.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pair.map((item) => (
            <figure key={item.slot} className="min-w-0">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm font-medium text-white">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary,#3472d8)]"
          >
            View More Detailing Work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
