import Link from "next/link";

export default function GalleryHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
      aria-labelledby="gallery-hero-heading"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 content-start gap-6 px-6 md:px-12">
        <div className="text-center">
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            Mobile Auto Detailing Gallery
          </p>
          <h1
            id="gallery-hero-heading"
            className="mx-auto mt-3 max-w-[20ch] text-balance text-4xl font-bold leading-tight text-white md:text-5xl"
          >
            Detailing Before and After
          </h1>
          <p className="mx-auto mt-4 max-w-[48ch] text-pretty text-base font-normal text-[var(--muted-foreground)]">
            See real results from mobile auto detailing in Northern New Jersey.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-[var(--foreground)] transition-colors hover:bg-[var(--muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              View Services
            </Link>
          </div>
        </div>

        <figure className="mt-2 min-h-[220px] overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
          <img
            src="/assets/images/before-and-after__hero__background.jpg"
            alt="Front three-quarter view of a vehicle with reflections across the hood"
            width={1920}
            height={1080}
            loading="eager"
            decoding="sync"
            className="aspect-video h-auto w-full object-cover"
          />
        </figure>
      </div>
    </section>
  );
}
