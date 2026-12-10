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
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home or workplace across Northern New Jersey.",
  },
  {
    q: "Which towns do you serve?",
    a: "We serve Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, Clifton, Bloomfield, Belleville, Kearny, Englewood Cliffs, and surrounding Northern NJ communities.",
  },
  {
    q: "What do you need on site?",
    a: "Very little. Our rigs carry water and power, so a driveway, garage, or parking spot with enough room to work is all we ask for.",
  },
  {
    q: "How far in advance should I book?",
    a: "Scheduling varies with the season. Reach out with your preferred date and we will confirm availability and the right service package for your vehicle.",
  },
];

export default function HomeServiceAreaAccordion() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-2 text-3xl font-semibold text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              We serve Northern New Jersey. Share your location to confirm
              which services are available on site.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--primary)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[var(--primary)]/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
            >
              <MapPin className="mr-2 h-4 w-4" aria-hidden="true" />
              View Service Areas
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-white/90 focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-[var(--muted-foreground)]">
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
