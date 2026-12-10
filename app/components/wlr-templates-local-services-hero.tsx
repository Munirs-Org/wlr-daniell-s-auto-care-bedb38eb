import Link from "next/link";
import { Check } from "lucide-react";

export default function WlrTemplatesLocalServicesHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative isolate flex min-h-[calc(100svh-var(--site-header-height,72px))] items-center overflow-hidden bg-[var(--background)]"
      aria-labelledby="local-services-hero-heading"
    >
      {/* Panoramic background image layer */}
      <div className="absolute inset-0">
        <img
          src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
          alt="Daniell's Auto Care mobile detailing hero"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-center"
        />
        {/* Directional left-to-right scrim, stops partway across */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent md:to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/40 md:bg-transparent"
        />
      </div>

      {/* Copy layer */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-[clamp(40px,3.75vw,80px)] md:px-12 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-montserrat text-xs font-semibold uppercase tracking-widest text-white">
            Daniell&apos;s Auto Care
          </p>
          <h1
            id="local-services-hero-heading"
            className="mt-4 font-montserrat text-[clamp(2rem,4vw,3.5rem)] font-bold leading-tight tracking-tight text-white"
          >
            Mobile Detailing in Northern NJ
          </h1>
          <p className="mt-4 max-w-[26rem] font-montserrat text-base font-normal leading-relaxed text-white/90">
            Get interior or exterior detailing at your location. Tell us what
            your vehicle needs and request a quote.
          </p>

          <ul className="mt-6 space-y-2">
            {[
              "We come to your home or workplace",
              "Interior, exterior, and paint protection services",
            ].map((point) => (
              <li
                key={point}
                className="flex items-start gap-2 font-montserrat text-sm font-normal text-white/90"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-montserrat text-sm font-semibold text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/25 bg-transparent px-5 font-montserrat text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
