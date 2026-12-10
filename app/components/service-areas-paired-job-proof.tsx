import Link from "next/link";

const areas = [
  { label: "Basking Ridge, NJ", href: "/service-areas/basking-ridge-nj" },
  { label: "Belleville, NJ", href: "/service-areas/belleville-nj" },
  { label: "Bernardsville, NJ", href: "/service-areas/bernardsville-nj" },
  { label: "Bloomfield, NJ", href: "/service-areas/bloomfield-nj" },
  { label: "Chatham, NJ", href: "/service-areas/chatham-nj" },
  { label: "Clifton, NJ", href: "/service-areas/clifton-nj" },
  { label: "Englewood Cliffs, NJ", href: "/service-areas/englewood-cliffs-nj" },
  { label: "Florham Park, NJ", href: "/service-areas/florham-park-nj" },
  { label: "Franklin Lakes, NJ", href: "/service-areas/franklin-lakes-nj" },
  { label: "Kearny, NJ", href: "/service-areas/kearny-nj" },
];

export default function ServiceAreasPairedJobProof() {
  return (
    <section
      id="before-after"
      aria-labelledby="before-after-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="before-after-heading"
          className="text-3xl font-semibold text-white md:text-4xl"
        >
          Before and After: Honda Interior
        </h2>
        <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-white/70">
          See the upholstery before and after dog hair removal.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
              <img
                src="/assets/images/about__testimonials__card-image.jpg"
                alt="Dog hair on the Honda's upholstery before cleaning"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium text-white/70">
              Before
            </figcaption>
          </figure>

          <figure className="min-w-0">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
              <img
                src="/assets/images/about__testimonials__card-image-2.jpg"
                alt="The same Honda upholstery after dog hair removal"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-sm font-medium text-white/70">
              After
            </figcaption>
          </figure>
        </div>

        <div className="mt-8">
          <Link
            href="/gallery"
            className="inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[#3472d8] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[#3472d8]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
          >
            View More Detailing Work
          </Link>
        </div>
      </div>
    </section>
  );
}
