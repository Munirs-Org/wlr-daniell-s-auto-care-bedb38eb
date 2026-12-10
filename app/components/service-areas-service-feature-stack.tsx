import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasServiceFeatureStack() {
  return (
    <section
      id="regional-services"
      aria-labelledby="regional-services-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[var(--color-primary)]">
            Service Areas
          </p>
          <h2
            id="regional-services-heading"
            className="mt-3 text-balance text-3xl font-semibold text-white md:text-4xl"
          >
            Explore Mobile Auto Detailing Service Areas
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
            We serve Northern New Jersey, including Basking Ridge. Tell us where
            the vehicle is and what it needs so we can confirm on-site
            availability.
          </p>
        </div>
        <div className="mt-10 min-w-0">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
