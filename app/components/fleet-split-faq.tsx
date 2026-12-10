import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin } from "lucide-react";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile operation. We bring our own water, power, and professional equipment to your home, office, or fleet yard anywhere in Northern New Jersey.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve Basking Ridge, Belleville, Bernardsville, Bloomfield, Chatham, Clifton, Englewood Cliffs, Florham Park, Franklin Lakes, Kearny, and surrounding Northern NJ communities.",
  },
  {
    q: "What do you need on site?",
    a: "Just a place to park the vehicle. Our detailing rigs carry their own water and power, so no driveway hookup or garage is required.",
  },
  {
    q: "Can you detail multiple fleet vehicles in one visit?",
    a: "Absolutely. We schedule fleet detailing in coordinated blocks so several vehicles are completed in a single visit with minimal disruption to your operation.",
  },
  {
    q: "How far in advance should I book?",
    a: "For individual vehicles, a few days' notice is usually enough. For fleet visits covering multiple vehicles, we recommend booking one to two weeks ahead.",
  },
];

export default function FleetSplitFaq() {
  return (
    <section
      id="fleet-service-area"
      aria-labelledby="fleet-service-area-heading"
      className="w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-8">
          {/* Left: intro + link */}
          <div className="min-w-0">
            <p className="mb-3 text-sm font-medium text-white/60">
              Service Area
            </p>
            <h2
              id="fleet-service-area-heading"
              className="text-balance text-[clamp(1.625rem,3vw,2.5rem)] font-bold leading-tight text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[46ch] text-base font-normal leading-relaxed text-white/85">
              Daniell&apos;s Auto Care provides mobile detailing in Northern
              New Jersey. Our team arrives at your driveway, office lot, or
              fleet yard with everything needed to complete the job on site.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
            >
              <MapPin className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
              View Service Areas
            </Link>
          </div>

          {/* Right: outlined accordion */}
          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] px-5 py-2 md:px-8">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <AccordionTrigger className="min-w-0 py-4 text-left text-base font-medium text-white hover:no-underline hover:text-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] [&>svg]:shrink-0">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-white/70">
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
