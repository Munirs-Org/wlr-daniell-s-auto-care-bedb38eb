import Link from "next/link";

const beforeSrc = "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp";
const afterSrc = "/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp";

export default function WlrTemplatesLocalServicesBeforeAfterProof() {
  return (
    <section
      id="local-service-proof"
      aria-labelledby="local-service-proof-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1fr_2fr]">
          {/* Editorial intro */}
          <div className="min-w-0">
            <p className="font-montserrat text-xs font-semibold uppercase tracking-widest text-neutral-200">
              Real Results
            </p>
            <h2
              id="local-service-proof-heading"
              className="mt-3 font-montserrat text-2xl font-bold leading-tight text-white md:text-3xl"
            >
              A Honda Interior Before and After
            </h2>
            <p className="mt-4 font-montserrat text-base font-normal leading-relaxed text-[#d6d3cb]">
              See the cabin before and after a detail focused on removing dog
              hair. Same job, same framing, no retouching.
            </p>
            <Link
              href="/gallery"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[#3472d8] px-5 font-montserrat text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              View the Gallery
            </Link>
          </div>

          {/* Paired figures */}
          <div className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2">
            <figure className="min-w-0">
              <figcaption className="mb-2 font-montserrat text-xs font-semibold uppercase tracking-widest text-[#d6d3cb]">
                Before
              </figcaption>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
                <img
                  src={beforeSrc}
                  alt="Dog hair visible in the Honda interior before detailing"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-contain"
                />
              </div>
            </figure>
            <figure className="min-w-0">
              <figcaption className="mb-2 font-montserrat text-xs font-semibold uppercase tracking-widest text-[#d6d3cb]">
                After
              </figcaption>
              <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-black">
                <img
                  src={afterSrc}
                  alt="Honda interior after detailing and dog hair removal"
                  loading="eager"
                  decoding="sync"
                  className="h-full w-full object-contain"
                />
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
