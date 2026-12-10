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
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home or workplace across Northern New Jersey.",
  },
  {
    q: "How do I know if you cover my area?",
    a: "We serve a wide range of towns in Northern New Jersey. Include your ZIP code when you request a quote and we will confirm availability for your address.",
  },
];

export default function ContactCoverage() {
  return (
    <section
      id="service-coverage"
      aria-labelledby="service-coverage-heading"
      className="w-full bg-[#171513] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Left: coverage statement + directory link */}
          <div className="flex flex-col items-start gap-5">
            <p className="text-sm font-medium uppercase tracking-widest text-neutral-200">
              Service Coverage
            </p>
            <h2
              id="service-coverage-heading"
              className="text-2xl font-bold text-white md:text-3xl"
            >
              Will You Come to My Location?
            </h2>
            <p className="max-w-[60ch] text-base font-normal leading-relaxed text-[#d6d3cb]">
              We offer mobile detailing in Northern New Jersey. Include your ZIP
              code so we can confirm availability.
            </p>
            <Link
              href="/service-areas"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#3472d8] px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[#3472d8]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3472d8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#171513]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              View Service Areas
            </Link>
          </div>

          {/* Right: bordered questions */}
          <div className="rounded-[14px] border border-white/10 bg-black/30 px-6 py-2">
            <Accordion type="single" collapsible>
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-[#3472d8] focus-visible:ring-2 focus-visible:ring-[#3472d8]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-[#d6d3cb]">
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
