import Link from "next/link";

export default function ContactQuoteCta() {
  return (
    <section
      aria-labelledby="contact-quote-cta-heading"
      className="w-full bg-[var(--primary)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 py-[clamp(40px,3.75vw,80px)]">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center border-t border-white/20 pt-[clamp(40px,3.75vw,80px)]">
          <div>
            <p className="text-sm font-medium mb-2">Free quotes, no obligation</p>
            <h2
              id="contact-quote-cta-heading"
              className="text-2xl font-bold text-[#14161a]"
            >
              Request a Free Detailing Quote
            </h2>
            <p className="mt-2 max-w-[65ch] text-base font-normal leading-relaxed text-[#14161a]/90">
              Share your vehicle details and the work you&rsquo;d like done. We
              come to you anywhere in Northern New Jersey.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-open-quote
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] bg-[#14161a] px-5 text-sm font-medium text-white transition-colors hover:bg-[#14161a]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--primary)]"
            >
              Get a Free Quote
            </button>
            <a
              href="tel:+19739167868"
              className="inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-[#14161a]/40 px-5 text-sm font-medium text-[#14161a] transition-colors hover:bg-[#14161a]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Call (973) 916-7868
            </a>
            <Link
              href="/contact"
              className="sr-only"
            >
              Contact Daniell&apos;s Auto Care
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
