import Link from "next/link";

export default function GalleryCoverageCta() {
  return (
    <section
      aria-labelledby="gallery-coverage-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--primary)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="gallery-coverage-heading"
            className="text-balance text-3xl font-bold text-[#14161a]"
          >
            Mobile Detailing in Northern New Jersey
          </h2>
          <p className="max-w-xl text-base font-normal leading-relaxed text-[#14161a]/85">
            Check whether your town is in our mobile service area.
          </p>
          <Link
            href="/service-areas"
            className="mt-2 inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] bg-[#14161a] px-5 font-medium whitespace-nowrap text-white transition-colors hover:bg-[#14161a]/90 focus-visible:ring-2 focus-visible:ring-[#14161a] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
          >
            View Service Areas
          </Link>
        </div>
      </div>
    </section>
  );
}
