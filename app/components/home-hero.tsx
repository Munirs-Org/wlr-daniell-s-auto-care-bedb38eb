import Link from "next/link";

export default function HomeHero() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="home-hero-heading"
    >
      <style>{`
        body:has(#home-hero-heading) footer :is(h2, p, a, address, address span, ul) {
          color: #fff !important;
        }
        body:has(#home-hero-heading) :is(header button, [aria-labelledby="home-hero-heading"] button, #home-services a[href="/services"])[class*="bg-[var(--primary)]"] {
          --primary: #3472d8;
          --primary-foreground: #fff;
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] {
          background-color: var(--surface, #0d0d0d);
          border-block: 1px solid rgb(255 255 255 / 10%);
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] :is(h2, p, a, button) {
          color: #fff;
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] :is(a, button) {
          --tw-ring-offset-color: var(--surface, #0d0d0d);
          --tw-ring-color: #fff;
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] button {
          background-color: transparent;
          border: 1px solid #3472d8;
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] a {
          border-color: rgb(255 255 255 / 30%);
        }
        body:has(#home-hero-heading) [aria-labelledby="home-fleet-heading"] :is(a, button):hover {
          background-color: rgb(255 255 255 / 8%);
        }
        @media (max-width: 767px) {
          body:has(#home-hero-heading) :is(header a[href="/"][aria-label], footer a) {
            display: inline-flex;
            min-height: 44px;
            align-items: center;
          }
        }
      `}</style>
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 md:px-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
            Mobile Detailing
          </p>
          <h1
            id="home-hero-heading"
            className="mx-auto max-w-[24ch] text-balance text-[clamp(1.65rem,4vw,3.5rem)] font-bold leading-[1.08] text-white"
          >
            Mobile Auto Detailing in Basking Ridge
          </h1>
          <p className="mx-auto max-w-[60ch] text-pretty text-base font-normal text-[var(--muted-foreground,#d6d3cb)]">
            Serving Northern New Jersey. Tell us where your vehicle is parked
            and we&rsquo;ll confirm which services we can perform there.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              data-open-quote="Mobile Auto Detailing"
              data-quote-mode="quote"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground,#ffffff)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Get a Free Quote
            </button>
            <Link
              href="/services"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md,10px)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Services
            </Link>
          </div>
        </div>
        <div className="relative h-[220px] w-full overflow-hidden rounded-[var(--radius-lg,14px)] border border-white/10 md:h-[clamp(220px,calc(100svh-475px),320px)]">
          <img
            src="/assets/images/02-crawled-hero-9f2b42ba649e.webp"
            alt="Dark vehicle under studio lighting"
            loading="eager"
            decoding="sync"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
