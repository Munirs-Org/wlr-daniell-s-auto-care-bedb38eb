import Link from "next/link";
import { ArrowRight, MapPin, Truck } from "lucide-react";

const coverageAreas = [
  { label: "Basking Ridge, NJ", href: "/service-areas/basking-ridge-nj" },
  { label: "Bernardsville, NJ", href: "/service-areas/bernardsville-nj" },
  { label: "Chatham, NJ", href: "/service-areas/chatham-nj" },
  { label: "Clifton, NJ", href: "/service-areas/clifton-nj" },
  { label: "Florham Park, NJ", href: "/service-areas/florham-park-nj" },
  { label: "Franklin Lakes, NJ", href: "/service-areas/franklin-lakes-nj" },
];

export default function WlrTemplatesServicesServiceProofAndRelatedLinks() {
  return (
    <section
      id="service-proof"
      aria-labelledby="service-proof-heading"
      className="wlr-bg-editorial-rules bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
          {/* Proof column */}
          <div>
            <p className="text-sm font-semibold text-white">Interior Detailing</p>
            <h2 id="service-proof-heading" className="mt-2 text-3xl font-bold text-white">
              Before and After
            </h2>
            <p className="mt-3 max-w-[65ch] text-base font-normal leading-relaxed text-white/80">
              See the difference interior detailing made on this Honda with dog hair in the cabin.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
                <div className="aspect-[4/3] w-full bg-black">
                  <img
                    src="/assets/images/04-crawled-honda-dog-hair-before-7668b95ecddc.webp"
                    alt="Dog hair in a Honda interior before detailing"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="border-t border-white/10 px-4 py-3 text-sm font-semibold text-white">
                  Before
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-[var(--radius-lg)] border border-white/10">
                <div className="aspect-[4/3] w-full bg-black">
                  <img
                    src="/assets/images/03-crawled-honda-dog-hair-after-3dded4da2506.webp"
                    alt="The same Honda interior after detailing"
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="border-t border-white/10 px-4 py-3 text-sm font-semibold text-white">
                  After
                </figcaption>
              </figure>
            </div>

            <Link
              href="/gallery"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:text-[#3472d8] focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:outline-none"
            >
              See more detailing results
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Rail column */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-black/40 p-6">
              <div className="flex items-center gap-3">
                <Truck className="h-5 w-5 text-[#3472d8]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white">Fleet Detailing</h3>
              </div>
              <p className="mt-3 text-base font-normal leading-relaxed text-white/80">
                We detail work trucks, vans, and company vehicles on site across Northern NJ.
              </p>
              <Link
                href="/services/fleet-detailing"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:outline-none"
              >
                Explore fleet detailing
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-[var(--radius-lg)] border border-white/10 bg-black/40 p-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-[#3472d8]" aria-hidden="true" />
                <h3 className="text-lg font-bold text-white">Coverage</h3>
              </div>
              <p className="mt-3 text-base font-normal leading-relaxed text-white/80">
                Mobile detailing across Northern New Jersey, including:
              </p>
              <ul className="mt-4 space-y-2">
                {coverageAreas.map((area) => (
                  <li key={area.href}>
                    <Link
                      href={area.href}
                      className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:text-[#3472d8] focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:outline-none"
                    >
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/service-areas"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:outline-none"
              >
                All service areas
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
