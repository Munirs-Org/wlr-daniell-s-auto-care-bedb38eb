import Link from "next/link";

export default function HomeBeforeAfterProof() {
  return (
    <section
      id="home-proof"
      aria-labelledby="home-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Before and After
          </p>
          <h2
            id="home-proof-heading"
            className="mt-2 text-balance text-3xl font-bold text-white"
          >
            See the Difference
          </h2>
          <p className="mt-3 text-base font-normal text-[var(--muted-foreground)]">
            A Honda interior before and after pet hair removal.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-1">
          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <div className="aspect-[4/3] w-full">
              <img
                src="/assets/images/06-crawled-jeep-mold-before-b0f84d034cfc.webp"
                alt="Dog hair in the Honda interior before detailing"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-white">
              Before
            </figcaption>
          </figure>

          <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <div className="aspect-[4/3] w-full">
              <img
                src="/assets/images/home__testimonials__card-image-2.jpg"
                alt="Honda interior after pet hair removal"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-3 text-sm font-semibold text-white">
              After
            </figcaption>
          </figure>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            See More Detailing Work
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
