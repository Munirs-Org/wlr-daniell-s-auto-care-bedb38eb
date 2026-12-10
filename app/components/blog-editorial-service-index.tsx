import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const highlights = [
  {
    title: "Document the condition first",
    body: "Take photos of pet hair, stains, or paint defects before requesting a quote.",
  },
  {
    title: "Match protection to the risk",
    body: "Choose protection based on the damage you want to prevent.",
  },
];

export default function BlogEditorialServiceIndex() {
  return (
    <section
      id="detailing-guides"
      aria-labelledby="detailing-guides-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <p className="text-sm font-medium text-[var(--muted-foreground)]">
          Detailing guides
        </p>
        <h2
          id="detailing-guides-heading"
          className="mt-2 text-balance text-3xl font-bold text-white"
        >
          Explore Mobile Auto Detailing Blog
        </h2>
        <p className="mt-3 max-w-2xl text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
          Start with what you want to fix, then choose the service that
          addresses it.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-8">
          {/* Lead feature */}
          <article className="min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src="/assets/images/services__product-grid__card-image-3.jpg"
                alt="Close view of reflected light on corrected automotive paint"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-6">
              <span className="mb-1.5 inline-flex max-w-full truncate rounded-[var(--radius-sm)] border border-white/10 px-2.5 py-1 text-xs font-medium text-[var(--muted-foreground)]">
                Paint correction
              </span>
              <h3 className="text-xl font-bold text-white">
                Reading reflected light before you book a correction
              </h3>
              <p className="mt-2 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                Swirls and holograms only show up under the right light. Learn
                how our detailers inspect panels so you know what a quote
                should include before work begins.
              </p>
            </div>
          </article>

          {/* Ruled reading index */}
          <div className="flex min-w-0 flex-col justify-center">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="border-t border-white/10 py-6 first:border-t-0 md:first:border-t"
              >
                <div className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]"
                  />
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
                      {item.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t border-white/10 pt-6">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-base font-medium text-white underline-offset-4 hover:text-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
              >
                View Detailing Services
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Live blog feed: single authoritative source for post cards */}
        <div className="mt-12">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
