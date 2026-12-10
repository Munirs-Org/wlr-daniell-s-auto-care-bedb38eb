import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Link from "next/link";

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service across Northern New Jersey. We bring our own water, power, and equipment to your home or workplace, so all you need to provide is a place to park.",
  },
  {
    q: "Which towns do you serve?",
    a: "We regularly detail in Basking Ridge, Bernardsville, Chatham, Florham Park, Franklin Lakes, and surrounding communities, with coverage extending across Northern New Jersey. If you are nearby, just ask and we will confirm availability.",
  },
  {
    q: "What should I include in my quote request?",
    a: "Tell us your vehicle's make and model, its overall condition, the services you are interested in (such as interior detailing, ceramic coating, or paint correction), and your location. A few photos help us give you the most accurate estimate.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most clients schedule one to two weeks ahead, though we can often accommodate sooner requests. Fleet and multi-vehicle jobs benefit from extra lead time so we can plan the visit efficiently.",
  },
  {
    q: "Do you offer recurring or fleet service?",
    a: "Yes. We set up recurring maintenance detailing for individual vehicles and scheduled fleet detailing for businesses throughout Northern New Jersey, all performed on site at your location.",
  },
];

export default function GalleryServiceAreaFaq() {
  return (
    <section
      id="service-area-faq"
      aria-labelledby="service-area-faq-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6">
          <div>
            <p className="text-sm font-medium text-[var(--primary)]">
              Service Area
            </p>
            <h2
              id="service-area-faq-heading"
              className="mt-2 text-3xl font-bold text-white"
            >
              Service Area FAQs
            </h2>
            <p className="mt-3 text-base text-[var(--muted-foreground)]">
              Find out where we detail and what to include in your request.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={faq.q}
                value={`faq-${i}`}
                className="border-b border-white/10"
              >
                <AccordionTrigger className="min-w-0 py-4 text-left font-medium text-white hover:no-underline hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--primary)] [&>svg]:shrink-0">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-[var(--muted-foreground)]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="pt-2">
            <Link
              href="/service-areas"
              className="inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-white transition-colors hover:bg-[var(--surface)] focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:outline-none"
            >
              View Service Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
