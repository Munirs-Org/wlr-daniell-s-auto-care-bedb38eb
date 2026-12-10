import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin } from "lucide-react";

const SERVICE_AREAS = [
  { name: "Basking Ridge, NJ", href: "/service-areas/basking-ridge-nj" },
  { name: "Belleville, NJ", href: "/service-areas/belleville-nj" },
  { name: "Bernardsville, NJ", href: "/service-areas/bernardsville-nj" },
  { name: "Bloomfield, NJ", href: "/service-areas/bloomfield-nj" },
  { name: "Chatham, NJ", href: "/service-areas/chatham-nj" },
  { name: "Clifton, NJ", href: "/service-areas/clifton-nj" },
  { name: "Englewood Cliffs, NJ", href: "/service-areas/englewood-cliffs-nj" },
  { name: "Florham Park, NJ", href: "/service-areas/florham-park-nj" },
  { name: "Franklin Lakes, NJ", href: "/service-areas/franklin-lakes-nj" },
  { name: "Kearny, NJ", href: "/service-areas/kearny-nj" },
];

const FAQS = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and equipment to your home or workplace across Northern New Jersey, so you never need to drop off your vehicle.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly serve Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, and surrounding communities, along with Belleville, Bloomfield, Clifton, Englewood Cliffs, and Kearny. If you are nearby but not listed, reach out and we will confirm availability.",
  },
  {
    q: "What do you need on site to complete a detail?",
    a: "Very little. Our rig carries its own water and power. We only need a safe place to park the vehicle, such as a driveway, garage, or assigned parking spot, for the length of the appointment.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most residential appointments can be scheduled within a few days to a week. Fleet and multi-vehicle jobs benefit from more lead time so we can plan the right crew and products for your location.",
  },
  {
    q: "Do you detail fleets at business locations?",
    a: "Yes. We service work trucks, vans, and company fleets on site throughout Northern New Jersey, scheduled around your business hours to keep your vehicles on the road.",
  },
];

export default function ServiceAreasCoverageFaq() {
  return (
    <section
      id="coverage-details"
      aria-labelledby="coverage-details-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.2fr]">
          {/* Left column: coverage summary */}
          <div>
            <p className="text-sm font-semibold text-[var(--color-primary)]">
              Coverage
            </p>
            <h2
              id="coverage-details-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
              We serve Northern New Jersey. On-site availability depends on
              your location and the service you request.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area.name}>
                  <Link
                    href={area.href}
                    className="group inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--color-primary)]"
                    />
                    <span className="truncate">{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-10 items-center whitespace-nowrap rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-medium text-[var(--primary-foreground)] transition-colors hover:bg-[var(--color-primary)]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Contact Us About Coverage
              </Link>
            </div>
          </div>

          {/* Right column: accordion */}
          <div>
            <Accordion
              type="single"
              collapsible
              className="w-full border-t border-white/10"
            >
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-[var(--color-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
