import Link from "next/link";

export default function GalleryFleetPhotoFeature() {
  return (
    <section
      id="fleet-detailing"
      aria-labelledby="fleet-detailing-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.5fr_1fr] md:items-center">
          <div className="min-w-[120px] overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
            <img
              src="/assets/images/contact__features-2__card-image.jpg"
              alt="Work vehicles at a mobile fleet detailing job"
              loading="eager"
              decoding="sync"
              className="aspect-[16/10] h-auto w-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-medium text-[var(--primary)]">
              Fleet Detailing
            </p>
            <h2
              id="fleet-detailing-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Mobile Fleet Detailing
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal text-[var(--muted-foreground)]">
              Daniell&apos;s Auto Care details work vehicles in Northern New
              Jersey. Share your vehicle count and location when you request a
              quote.
            </p>
            <Link
              href="/fleet"
              className="mt-6 inline-flex items-center gap-2 rounded-[var(--radius-md)] px-5 h-10 font-medium whitespace-nowrap shrink-0 bg-[var(--primary)] text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              Explore Fleet Detailing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
