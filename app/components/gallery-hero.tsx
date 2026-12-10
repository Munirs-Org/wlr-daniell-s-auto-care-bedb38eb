import Link from "next/link";

export default function GalleryHero() {
  return (
    <section
      className="wlr-bg-editorial-rules relative w-full bg-[var(--background)]"
      style={{ minHeight: "calc(100svh - var(--site-header-height, 72px))" }}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
          Mobile Auto Detailing Gallery
        </p>
        <h1 className="mx-auto mt-4 max-w-[19ch] text-balance text-center text-4xl font-bold leading-tight text-white md:text-5xl">
          Detailing Before and After
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-base font-normal leading-relaxed text-white/85">
          See real mobile auto detailing jobs by Daniell&apos;s Auto Care in
          Northern New Jersey.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-open-quote="Detailing Before and After"
            data-quote-mode="quote"
            aria-haspopup="dialog"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Get a Quote
          </button>
          <Link
            href="/services"
            className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/15 bg-transparent px-5 font-medium text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            View Services
          </Link>
        </div>
        <div className="mt-10 w-full min-w-0">
          <div className="relative mx-auto aspect-video w-full max-w-5xl overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <img
              src="/assets/images/before-and-after__hero__background.jpg"
              alt="Dark sedan viewed from the front quarter after detailing"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
