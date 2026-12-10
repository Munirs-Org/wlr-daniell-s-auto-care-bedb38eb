import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesServiceFeatureGrid() {
  return (
    <section
      id="service-features"
      aria-labelledby="service-features-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold tracking-wide text-[var(--primary)]">
            Services
          </p>
          <h2
            id="service-features-heading"
            className="mt-2 text-balance text-2xl font-bold text-white md:text-4xl"
          >
            Explore Auto Detailing Services in Northern NJ
          </h2>
          <p className="mt-3 text-sm font-normal leading-relaxed text-[var(--color-border,#d6d3cb)] md:text-base">
            Choose the work your vehicle needs, from cabin cleanup to paint
            protection.
          </p>
        </div>

        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
