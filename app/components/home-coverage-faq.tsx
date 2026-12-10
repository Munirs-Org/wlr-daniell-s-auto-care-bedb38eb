import Link from "next/link";
import { MapPin } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const serviceAreas = [
  { name: "Basking Ridge, NJ", href: "/service-areas/basking-ridge-nj" },
  { name: "Belleville, NJ", href: "/service-areas/belleville-nj" },
  { name: "Bernardsville, NJ", href: "/service-areas/bernardsville-nj" },
  { name: "Bloomfield, NJ", href: "/service-areas/bloomfield-nj" },
  { name: "Chatham, NJ", href: "/service-areas/chatham-nj" },
  { name: "Clifton, NJ", href: "/service-areas/clifton-nj" },
  { name: "Englewood Cliffs, NJ", href: "/service-areas/englewood-cliffs-nj" },
  { name: "Florham Park, NJ", href: "/service-areas/florham-park-nj" },
  { name: "Franklin Lakes, NJ", href: "/service-areas/franklin-lakes-nj" },
  { name: "Kearny, NJ", href: "/service-areas/kearny-nj" },
];

const faqs = [
  {
    q: "Will you come to my location?",
    a: "Yes. Daniell's Auto Care is a fully mobile detailing service. We bring our own water, power, and equipment to your home or workplace anywhere in Northern New Jersey.",
  },
  {
    q: "How do I know if you cover my town?",
    a: "We serve the ten towns listed here and surrounding communities. Share your ZIP code through the quote form or give us a call and we will confirm availability for your address.",
  },
  {
    q: "Do you need access to water or electricity?",
    a: "No. Our detailing rig carries its own water and power, so we can complete a full detail in your driveway, garage, or office parking lot without hookups.",
  },
  {
    q: "How far in advance should I book?",
    a: "Most customers book one to two weeks ahead, though we can often accommodate shorter notice. Fleet and multi-vehicle jobs benefit from scheduling earlier in the week.",
  },
  {
    q: "What happens if it rains on my appointment day?",
    a: "We monitor the weather and will reach out to reschedule or move the service under cover if you have a garage or carport available. You are never charged for a weather reschedule.",
  },
];

export default function HomeCoverageFaq() {
  return (
    <section
      id="home-coverage"
      aria-labelledby="home-coverage-heading"
      className="wlr-bg-editorial-rules bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          {/* Left: coverage summary */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[var(--primary)]">
              Service Coverage
            </p>
            <h2
              id="home-coverage-heading"
              className="mt-3 text-balance text-3xl font-bold text-white"
            >
              Will You Come to My Location?
            </h2>
            <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-muted-foreground">
              We serve Northern New Jersey. Share your ZIP code so we can
              confirm availability for your service.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <li key={area.href}>
                  <Link
                    href={area.href}
                    className="focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] group inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-[var(--primary)]"
                  >
                    <MapPin
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[var(--primary)]"
                    />
                    <span className="truncate">{area.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-white/10 pt-6">
              <Link
                href="/service-areas"
                className="focus-visible:ring-2 focus-visible:ring-[var(--primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)] inline-flex h-10 items-center rounded-[var(--radius-md)] border border-white/10 bg-transparent px-5 text-sm font-medium whitespace-nowrap text-foreground transition-colors hover:bg-muted"
              >
                View Service Areas
              </Link>
            </div>
          </div>

          {/* Right: compact accordion */}
          <div>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.q}
                  value={`faq-${i}`}
                  className="border-b border-white/10"
                >
                  <AccordionTrigger className="py-4 text-left font-medium text-foreground hover:no-underline hover:text-[var(--primary)] focus-visible:ring-2 focus-visible:ring-[var(--primary)]">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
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
