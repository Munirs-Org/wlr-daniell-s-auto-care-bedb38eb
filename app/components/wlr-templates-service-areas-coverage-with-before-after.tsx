import Link from "next/link";

const steps = [
  {
    title: "Share your service address",
    body: "Tell us where the vehicle will be parked and which service you need.",
  },
  {
    title: "Confirm the work and appointment time",
    body: "We confirm availability and agree on a time that fits your schedule.",
  },
  {
    title: "Prepare for your on-site appointment",
    body: "We arrive fully equipped with water and power, so no setup is needed on your end.",
  },
];

export default function WlrTemplatesServiceAreasCoverageWithBeforeAfter() {
  return (
    <section
      id="coverage-and-proof"
      aria-labelledby="coverage-and-proof-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {/* Narrower column: coverage copy + ordered steps */}
          <div className="min-w-0">
            <p className="font-semibold text-xs uppercase tracking-wider text-[var(--primary)]">
              Coverage and Scheduling
            </p>
            <h2
              id="coverage-and-proof-heading"
              className="mt-3 font-bold text-balance text-3xl text-white"
            >
              Coverage and Scheduling
            </h2>
            <p className="mt-4 font-normal text-base leading-relaxed tabular-nums text-muted-foreground">
              We serve Northern New Jersey. Share your location and requested
              service so we can confirm availability and discuss timing.
            </p>

            <ol className="mt-8 space-y-5">
              {steps.map((step, i) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)] font-semibold text-sm text-[#14161a] tabular-nums"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-normal text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                Check Your Location
              </Link>
            </div>
          </div>

          {/* Wider column: matched before/after job pair, whole card links to /gallery */}
          <div className="min-w-0">
            <Link
              href="/gallery"
              aria-label="View the Honda pet hair removal before and after job in our gallery"
              className="group block overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--color-surface)] transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2">
                <figure className="min-w-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-black">
                    <img
                      src="/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp"
                      alt="Honda interior with visible pet hair before detailing"
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-semibold text-xs uppercase tracking-wider text-muted-foreground">
                    Before
                  </figcaption>
                </figure>
                <figure className="min-w-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-black">
                    <img
                      src="/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp"
                      alt="Honda interior after pet hair removal"
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 font-semibold text-xs uppercase tracking-wider text-[var(--primary)]">
                    After
                  </figcaption>
                </figure>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3">
                <p className="min-w-0 font-semibold text-sm text-white">
                  Pet hair removal in a Honda interior
                </p>
                <span className="shrink-0 whitespace-nowrap font-medium text-sm text-[var(--primary)]">
                  View in gallery
                  <span aria-hidden="true" className="ml-1 inline-block transition-transform group-hover:translate-x-0.5">
                    &rarr;
                  </span>
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
