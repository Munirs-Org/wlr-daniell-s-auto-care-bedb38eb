import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const figures = [
  {
    src: "/assets/images/home__testimonials__card-image.jpg",
    alt: "Pet hair visible on the Honda upholstery before detailing",
    caption: "Before",
  },
  {
    src: "/assets/images/home__testimonials__card-image-2.jpg",
    alt: "Honda upholstery after the pet hair removal detail",
    caption: "After",
  },
];

export default function HomePairedDetailingProof() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[var(--color-primary)]">
            Before and After
          </p>
          <h2
            id="before-after-heading"
            className="mt-2 text-3xl font-semibold text-white"
          >
            See the Difference
          </h2>
          <p className="mt-3 text-base font-normal text-[var(--color-muted-foreground,#d6d3cb)]">
            A Honda interior before and after pet hair removal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-px">
          {figures.map((figure) => (
            <figure key={figure.src} className="min-w-0">
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface,#171513)]">
                <img
                  src={figure.src}
                  alt={figure.alt}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-sm font-medium text-white">
                {figure.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button
            asChild
            variant="outline"
            className="rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap border-white/10 bg-transparent hover:bg-muted focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            <Link href="/gallery">
              See More Detailing Work
              <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
