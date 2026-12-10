import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile operation. We bring our own water, power, and professional equipment to your home or workplace across Northern New Jersey, so you never need to drop off your vehicle.",
  },
  {
    q: "Which areas do you serve?",
    a: "We serve communities throughout Northern New Jersey, including Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, Clifton, Bloomfield, Belleville, Kearny, and Englewood Cliffs.",
  },
  {
    q: "What should I include in my quote request?",
    a: "Tell us your vehicle's make and model, its overall condition, which services you are interested in (interior, exterior, ceramic coating, paint correction, or paint protection film), and your location. That helps us give you an accurate estimate.",
  },
  {
    q: "How do I schedule an appointment?",
    a: "Submit the quote form or call us directly. Once we confirm the scope of work, we agree on a day and time that works for you and arrive fully equipped at your location.",
  },
];

export default function ServicesServiceAreaFaq() {
  return (
    <section
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
      aria-labelledby="services-faq-heading"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <div>
            <h2
              id="services-faq-heading"
              className="text-3xl font-bold text-white md:text-4xl"
            >
              Mobile Detailing FAQs
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
              Check where we work and what to include in your request.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex h-10 items-center rounded-[var(--radius-md)] bg-[var(--color-primary,#3472d8)] px-5 text-sm font-medium whitespace-nowrap text-[var(--primary-foreground)] transition-colors hover:bg-[#2b5fb8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary,#3472d8)]"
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
                  <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-white/80">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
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
