import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Feature = {
  badge: string;
  title: string;
  body: string;
  image: string;
  alt: string;
};

const features: Feature[] = [
  {
    badge: "Interior Detailing",
    title: "Cabins Reset the Right Way",
    body: "We vacuum, shampoo, and steam every surface we touch. Pet hair, stains, and daily grime come out, and the cabin you drive home in feels genuinely clean again.",
    image: "/assets/images/about__features__card-image.jpg",
    alt: "Detailed seat upholstery and center console",
  },
  {
    badge: "Paint Correction",
    title: "Paint Brought Back to Life",
    body: "Swirls, light scratches, and oxidation are machine-polished out panel by panel. The finish comes back glossy, even, and ready for protection.",
    image: "/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp",
    alt: "Shop lights reflected across a corrected painted panel",
  },
  {
    badge: "Window Tinting",
    title: "Glass and Trim, Finished Clean",
    body: "Tint is cut and installed with careful edges, and every surrounding trim line is detailed so the whole vehicle reads as one finished job.",
    image: "/assets/images/about__features__card-image-3.jpg",
    alt: "Tinted side window and surrounding trim",
  },
];

export default function AboutServiceFeatureStack() {
  return (
    <section
      id="service-story"
      aria-labelledby="service-story-heading"
      className="wlr-bg-editorial-rules w-full bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="service-story-heading"
            className="text-balance text-3xl font-bold leading-tight text-white md:text-4xl"
          >
            About Daniell&apos;s Auto Care Story
          </h2>
          <p className="mt-4 text-base font-normal leading-relaxed text-white/70">
            We provide mobile detailing across Northern New Jersey. The work
            depends on what your vehicle needs, whether that&apos;s a clean
            cabin, paint correction, or surface protection.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:mt-16">
          {features.map((feature, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <div
                key={feature.title}
                className="grid min-w-0 grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-8"
              >
                <div
                  className={`min-w-0 md:col-span-6 ${
                    imageFirst ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)]">
                    <img
                      src={feature.image}
                      alt={feature.alt}
                      loading="eager"
                      decoding="sync"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`min-w-0 md:col-span-6 ${
                    imageFirst ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <div className="flex flex-wrap min-w-0 gap-2">
                    <span className="inline-flex max-w-full items-center rounded-full border border-white/10 bg-transparent px-2.5 py-0.5 text-xs font-medium tracking-wide text-white/80">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-white md:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base font-normal leading-relaxed text-white/70">
                    {feature.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center md:mt-16">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 h-10 font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] focus-visible:outline-none"
          >
            View Detailing Services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
