export default function AboutJobComparison() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            Before and After
          </p>
          <h2
            id="before-after-heading"
            className="mt-2 text-3xl font-bold text-white md:text-4xl"
          >
            Before and After an Interior Detail
          </h2>
          <p className="mt-3 text-base text-[var(--muted-foreground)]">
            See a Honda interior before and after a dog hair cleanup.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-[var(--section-gap,48px)] md:grid-cols-2 [&>*]:min-w-0">
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
              <img
                src="/assets/images/about__testimonials__card-image.jpg"
                alt="Dog hair visible in the Honda interior"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[var(--muted-foreground)]">
              Before: dog hair throughout the cabin.
            </figcaption>
          </figure>

          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
              <img
                src="/assets/images/about__testimonials__card-image-2.jpg"
                alt="The same Honda interior after the dog hair cleanup"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm text-[var(--muted-foreground)]">
              After: a clean, refreshed interior.
            </figcaption>
          </figure>
        </div>

        <div className="mt-8">
          <a
            href="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            See More Detailing Work
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
