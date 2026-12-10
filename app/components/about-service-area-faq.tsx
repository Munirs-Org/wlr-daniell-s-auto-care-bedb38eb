import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Will you come to my location?",
    answer:
      "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and professional equipment to your home, office, or storage facility anywhere in Northern New Jersey.",
  },
  {
    question: "Which towns do you serve?",
    answer:
      "We serve communities across Northern New Jersey, including Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, Bloomfield, Belleville, Clifton, Kearny, and Englewood Cliffs.",
  },
  {
    question: "What do you need on site to complete a detail?",
    answer:
      "Very little. Our rig carries its own water and power, so we only need a safe place to park the vehicle and access to the keys. Driveways, garages, and office lots all work well.",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "Most single-vehicle details can be scheduled within a few days. Fleet and multi-vehicle appointments benefit from a week or more of notice so we can plan the right crew and window.",
  },
];

export default function AboutServiceAreaFaq() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid max-w-3xl grid-cols-1 gap-[var(--section-gap)]">
          <div>
            <p className="text-sm font-medium text-[var(--color-primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-2 text-3xl font-bold text-white md:text-4xl"
            >
              Mobile Detailing Service Area
            </h2>
            <p className="mt-3 text-base font-normal text-[var(--color-muted-foreground,#d6d3cb)]">
              We detail vehicles at homes and workplaces across Northern New
              Jersey. Here is how a mobile visit works.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${i}`}
                className="border-b border-white/10"
              >
                <AccordionTrigger className="py-4 text-left font-medium text-white hover:no-underline hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-[var(--color-muted-foreground,#d6d3cb)]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div>
            <Link
              href="/service-areas"
              className="inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:outline-none"
            >
              View Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
