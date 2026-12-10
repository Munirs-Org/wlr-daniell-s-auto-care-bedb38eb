export default function FleetBeforeAfter() {
  return (
    <section
      id="detailing-proof"
      aria-labelledby="detailing-proof-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-[var(--color-primary)]">
            Detailing Proof
          </p>
          <h2
            id="detailing-proof-heading"
            className="mt-3 text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight text-white"
          >
            Interior Detailing, Before and After
          </h2>
          <p className="mt-4 text-base font-normal text-white/85">
            See the difference after pet hair removal in a Honda interior.
          </p>
        </div>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)]">
              <img
                src="/assets/images/about__testimonials__card-image.jpg"
                alt="Pet hair visible in the Honda interior before detailing"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium text-white/85">
              Before
            </figcaption>
          </figure>

          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)]">
              <img
                src="/assets/images/about__testimonials__card-image-2.jpg"
                alt="The Honda interior after pet hair removal"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium text-white/85">
              After
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
