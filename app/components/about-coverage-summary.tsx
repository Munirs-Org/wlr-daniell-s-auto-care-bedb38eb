import Link from "next/link";

export default function AboutCoverageSummary() {
  return (
    <section
      id="service-coverage"
      aria-labelledby="service-coverage-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 justify-items-center gap-4 text-center">
          <h2
            id="service-coverage-heading"
            className="text-balance text-3xl font-bold leading-tight text-white md:text-4xl"
          >
            Serving Northern New Jersey
          </h2>
          <p className="max-w-[52ch] text-base font-normal leading-relaxed text-muted-foreground">
            Check our service areas for mobile detailing near you.
          </p>
          <Link
            href="/service-areas"
            className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] underline underline-offset-4 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
          >
            View Service Areas
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
