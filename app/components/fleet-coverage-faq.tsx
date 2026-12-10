import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile operation. We bring our own water, power, and professional equipment to your driveway, office lot, or fleet yard anywhere in Northern New Jersey.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve Basking Ridge, Belleville, Bernardsville, Bloomfield, Chatham, Clifton, Englewood Cliffs, Florham Park, Franklin Lakes, Kearny, and surrounding Northern NJ communities.",
  },
  {
    q: "What do you need at my site?",
    a: "Very little. Our rigs carry their own water and power. We only ask for a reasonably level parking spot and access to the vehicles on the scheduled day.",
  },
  {
    q: "Can you detail multiple fleet vehicles in one visit?",
    a: "Yes. We schedule fleet work in batches so several vehicles can be completed in a single visit, with recurring plans available for businesses that need regular upkeep.",
  },
  {
    q: "How do I confirm coverage for my ZIP code?",
    a: "Share your ZIP code and site access details when you request a quote, and we will confirm availability and scheduling for your location.",
  },
];

export default function FleetCoverageFaq() {
  return (
    <section
      id="fleet-coverage"
      aria-labelledby="fleet-coverage-heading"
      className="border-t border-white/10 bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-10">
          <div>
            <p className="text-sm font-semibold text-[var(--primary)]">
              Service Coverage
            </p>
            <h2
              id="fleet-coverage-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-muted-foreground">
              We serve Northern New Jersey. Share your site ZIP code and access
              details so we can confirm whether we can work at your location.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Basking Ridge, NJ",
                "Belleville, NJ",
                "Bernardsville, NJ",
                "Bloomfield, NJ",
                "Chatham, NJ",
                "Clifton, NJ",
                "Englewood Cliffs, NJ",
                "Florham Park, NJ",
                "Franklin Lakes, NJ",
                "Kearny, NJ",
              ].map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <MapPin
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[var(--primary)]"
                  />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/service-areas"
              className="mt-8 inline-flex h-10 items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 font-medium text-white transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              View Service Areas
            </Link>
          </div>

          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-foreground hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                    {item.a}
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
