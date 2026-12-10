import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile operation. We bring our own water, power, and professional equipment to your home or workplace anywhere in Northern New Jersey.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly serve Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, and surrounding communities across Bergen, Essex, Morris, and Somerset counties.",
  },
  {
    q: "What do you need on site?",
    a: "Very little. Our detailing rigs carry water and power, so a driveway, garage, or parking spot with enough room to work around the vehicle is all we ask for.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most single-vehicle details can be scheduled within a week. Fleet work and multi-vehicle visits benefit from a bit more lead time so we can plan the right crew and products.",
  },
  {
    q: "Can you detail more than one vehicle in a visit?",
    a: "Absolutely. Many clients combine household vehicles or schedule fleet detailing in a single visit, which keeps downtime low and pricing efficient.",
  },
];

export default function BlogServiceAreaAccordion() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Mobile Detailing in Northern New Jersey
            </h2>
            <p className="mt-3 max-w-[45ch] text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
              Answers to common questions about coverage and planning a visit.
            </p>
            <Button asChild variant="default" className="mt-6 h-10 rounded-[var(--radius-md)] px-5 font-medium whitespace-nowrap">
              <Link href="/service-areas">View Service Areas</Link>
            </Button>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible>
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <h3>
                    <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                      {faq.q}
                    </AccordionTrigger>
                  </h3>
                  <AccordionContent className="text-sm leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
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
