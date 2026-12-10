import Link from "next/link";

const pair = [
  {
    caption: "Before",
    src: "/assets/images/about__testimonials__card-image.jpg",
    alt: "Honda interior before dog hair removal",
  },
  {
    caption: "After",
    src: "/assets/images/about__testimonials__card-image-2.jpg",
    alt: "Honda interior after dog hair removal",
  },
];

export default function FleetBeforeAfterPair() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="fleet-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[var(--primary)]">
            Detailing Proof
          </p>
          <h2
            id="fleet-proof-heading"
            className="mt-2 text-3xl font-bold text-white"
          >
            Before and After Interior Detailing
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-[var(--muted-foreground,#d6d3cb)]">
            See the results of dog hair removal on a Honda interior.
          </p>
          <Link
            href="/gallery"
            className="mt-5 inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--surface,#171513)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
          >
            Browse More Detailing Work
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {pair.map((item) => (
            <figure key={item.caption} className="m-0">
              <figcaption className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
                {item.caption}
              </figcaption>
              <div className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface,#171513)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="eager"
                  decoding="sync"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
