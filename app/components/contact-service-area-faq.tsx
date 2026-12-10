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
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home or workplace anywhere in Northern New Jersey.",
  },
  {
    q: "Which towns do you serve?",
    a: "We serve communities across Northern New Jersey, including Basking Ridge, Bernardsville, Chatham, Clifton, and surrounding areas. View the full directory on our service areas page.",
  },
  {
    q: "What do you need on site?",
    a: "Very little. Our rig carries its own water and power, so a driveway, garage, or parking area with enough room to work around the vehicle is all we need.",
  },
  {
    q: "How do I schedule an appointment?",
    a: "Call us or send a request through the quote form. We will confirm a date and arrival window that works for your schedule.",
  },
  {
    q: "Can you detail more than one vehicle at a time?",
    a: "Yes. We regularly handle multi-vehicle homes and fleet visits. Let us know how many vehicles you have and we will plan the visit accordingly.",
  },
];

export default function ContactServiceAreaFaq() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
      aria-labelledby="contact-faq-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-8 items-start">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Service Area
            </p>
            <h2
              id="contact-faq-heading"
              className="mt-2 text-3xl font-semibold leading-tight text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Daniell&apos;s Auto Care offers mobile detailing in Northern New
              Jersey. We travel to homes and businesses across the region, so
              your vehicle gets professional care without a trip to a shop.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex h-10 items-center gap-2 rounded-[var(--radius-md)] border border-white/10 px-5 font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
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
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[var(--muted-foreground)]">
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
