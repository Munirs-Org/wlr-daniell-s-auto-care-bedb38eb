import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServicesServiceCatalog() {
  return (
    <section
      id="service-catalog"
      aria-labelledby="service-catalog-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="service-catalog-heading"
            className="text-balance text-3xl font-bold text-white md:text-4xl"
          >
            Explore Auto Detailing Services in Northern NJ
          </h2>
          <p className="mt-3 text-base font-normal leading-relaxed text-muted-foreground">
            Choose a service to request a quote for your vehicle.
          </p>
        </div>
        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="services" limit={24} />
        </div>
      </div>
    </section>
  );
}
