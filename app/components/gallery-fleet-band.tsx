import Link from "next/link";

export default function GalleryFleetBand() {
  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_auto] md:items-end md:gap-8">
          <div className="min-w-0">
            <h2
              id="fleet-detailing-heading"
              className="text-3xl font-bold text-white"
            >
              Detailing for Work Vehicles
            </h2>
            <p className="mt-3 max-w-prose text-base font-normal leading-relaxed text-white/85">
              Daniell&apos;s Auto Care provides mobile fleet detailing in
              Northern New Jersey.
            </p>
          </div>
          <div className="flex md:justify-end">
            <Link
              href="/fleet"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none hover:underline"
            >
              Explore Fleet Detailing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
