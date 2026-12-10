import Link from "next/link";

export default function AboutFleetFeature() {
  return (
    <section
      id="fleet-care"
      aria-labelledby="fleet-care-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Copy first on mobile; right five columns on desktop */}
          <div className="order-1 min-w-0 md:order-2 md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--primary)]">
              Fleet Care
            </p>
            <h2
              id="fleet-care-heading"
              className="mt-3 text-balance text-3xl font-bold leading-tight text-white md:text-4xl"
            >
              Mobile Fleet Detailing
            </h2>
            <p className="mt-4 max-w-prose text-base font-normal leading-relaxed text-white/70">
              We detail fleet vehicles in Northern New Jersey. Tell us what you
              drive and where your vehicles are based.
            </p>
            <div className="mt-6">
              <Link
                href="/fleet"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
              >
                Explore Fleet Detailing
              </Link>
            </div>
          </div>

          {/* Fleet photograph: seven columns on desktop, below copy on mobile */}
          <div className="order-2 min-w-0 md:order-1 md:col-span-7">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
              <img
                src="/assets/images/about__features-2__card-image.jpg"
                alt="Fleet vehicle exterior after detailing"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
