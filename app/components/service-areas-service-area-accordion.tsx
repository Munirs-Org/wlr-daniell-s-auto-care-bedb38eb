import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home, office, or fleet lot anywhere in Northern New Jersey.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly serve Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, and surrounding communities across Northern New Jersey. If you are nearby, just ask and we will confirm coverage.",
  },
  {
    q: "What do you need on site?",
    a: "Very little. Our rig carries its own water and power, so a driveway, garage, or parking area with enough room to work around the vehicle is all we need.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most single-vehicle details can be scheduled within a few days. Fleet and multi-vehicle jobs benefit from a week or more of lead time so we can plan the visit around your schedule.",
  },
  {
    q: "Can you detail a fleet at our business address?",
    a: "Absolutely. We schedule fleet detailing visits at commercial locations throughout Northern New Jersey, staging vehicles in rotation so your team keeps working while we detail.",
  },
];

export default function ServiceAreasServiceAreaAccordion() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-3 text-3xl font-semibold text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base font-normal leading-relaxed text-[var(--muted-foreground)]">
              Here&apos;s how to check coverage for your vehicle or fleet.
            </p>
          </div>

          <div className="min-w-0 rounded-[var(--radius-lg)] border border-white/10 bg-[var(--surface)] px-5 md:px-8">
            <Accordion type="single" collapsible>
              {faqs.map((item, i) => (
                <AccordionItem
                  key={item.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-[var(--foreground)] hover:no-underline focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-[var(--muted-foreground)]">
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
