"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { MapPin } from "lucide-react";

const SERVICE_AREAS = [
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
];

const FAQS = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home, office, or storage facility anywhere in Northern New Jersey.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly serve Basking Ridge, Belleville, Bernardsville, Bloomfield, Chatham, Clifton, Englewood Cliffs, Florham Park, Franklin Lakes, and Kearny. If you are nearby in Northern NJ, reach out and we will confirm coverage for your address.",
  },
  {
    q: "What do you need on site to detail my vehicle?",
    a: "Very little. Our rig carries its own water and power, so a driveway, garage, or parking spot with enough room to work around the vehicle is all we need. We handle the rest.",
  },
  {
    q: "How do I schedule an appointment?",
    a: "Request a free quote through the form on this site or call us directly. We will confirm the services you need, agree on a time window, and arrive fully equipped at the scheduled time.",
  },
  {
    q: "Can you detail more than one vehicle at a stop?",
    a: "Yes. Many clients have us detail household or fleet vehicles during a single visit, which keeps scheduling simple and efficient. Let us know how many vehicles you have when you request your quote.",
  },
];

export default function WlrTemplatesLocalServicesServiceAreaFaq() {
  return (
    <section
      id="local-service-faq"
      aria-labelledby="local-service-faq-heading"
      className="w-full bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-primary)]">Service Area</p>
            <h2
              id="local-service-faq-heading"
              className="mt-2 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-tight text-white"
            >
              Service Area and Scheduling
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
              We provide mobile auto detailing in Northern New Jersey. Our team arrives at your
              driveway or workplace fully equipped, so there is nothing for you to prepare.
            </p>
            <ul className="mt-6 space-y-2">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="flex items-center gap-2 text-sm font-normal text-white/80">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                type="button"
                variant="default"
                data-open-quote
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "quote" } }));
                  }
                }}
                className="h-10 rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Get a Quote
              </Button>
              <Link
                href="/service-areas"
                className="inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap shrink-0 text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                View Service Areas
              </Link>
            </div>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {FAQS.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-white/90 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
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
