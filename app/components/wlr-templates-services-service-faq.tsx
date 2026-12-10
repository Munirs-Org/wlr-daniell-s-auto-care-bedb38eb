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
    a: "Yes. Daniell's Auto Care is a fully mobile detailing operation serving Northern New Jersey. We bring our own water, power, and professional equipment to your home or workplace, so you never have to drive anywhere.",
  },
  {
    q: "What services do you offer on-site?",
    a: "We perform interior and exterior detailing, paint correction, ceramic coating, paint protection film, window tinting, and fleet detailing, all completed at your driveway or parking area.",
  },
  {
    q: "How long does a typical detail take?",
    a: "Most standard details take between two and four hours. Larger vehicles, heavy interior work, or multi-stage paint correction can take longer, and we will give you a clear time estimate with your quote.",
  },
  {
    q: "Do you detail commercial or fleet vehicles?",
    a: "Yes. We work with businesses across Northern NJ to keep company cars, vans, and small fleets clean and protected, scheduled around your operating hours.",
  },
  {
    q: "How do I get a quote?",
    a: "Call us or send a request through our contact page. Tell us your vehicle, its condition, and your location, and we will respond with a straightforward, no-obligation estimate.",
  },
];

export default function WlrTemplatesServicesServiceFaq() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-[var(--primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-2 text-balance text-3xl font-semibold text-white"
            >
              Mobile Detailing FAQs
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-muted-foreground">
              Quick answers about how our mobile detailing service works across
              Northern New Jersey.
            </p>
            <Link
              href="/service-areas"
              className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--primary)] underline underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              View Service Areas
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>

          <div className="min-w-0">
            <Accordion type="single" collapsible>
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-foreground hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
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
