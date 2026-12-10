import Link from "next/link";
import { ArrowRight } from "lucide-react";

const cards = [
  {
    title: "Explore Detailing Services",
    description:
      "Interior and exterior detailing, ceramic coating, paint correction, paint protection film, and window tinting, all performed at your driveway or workplace.",
    href: "/services",
    cta: "View Services",
  },
  {
    title: "Check Your Service Area",
    description:
      "We bring fully equipped mobile detailing units to homes and businesses across Northern New Jersey, from Basking Ridge to Kearny.",
    href: "/service-areas",
    cta: "See Coverage",
  },
];

export default function ContactServiceLinks() {
  return (
    <section
      id="service-inquiries"
      aria-labelledby="service-inquiries-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--primary)]">
              Service Inquiries
            </p>
            <h2
              id="service-inquiries-heading"
              className="mt-3 text-2xl font-bold text-white md:text-3xl"
            >
              Find the Right Service
            </h2>
            <p className="mt-4 text-base font-normal leading-relaxed text-muted-foreground">
              Not sure which detailing service fits your vehicle? Browse our
              full service lineup or confirm coverage for your town, then
              request a free quote.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {cards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group block rounded-[var(--radius-lg)] border border-white/10 bg-card/85 p-6 backdrop-blur-sm transition-colors hover:border-[var(--primary)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] md:p-8"
              >
                <h3 className="text-lg font-bold text-white md:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-base font-normal leading-relaxed text-muted-foreground">
                  {card.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--primary)]">
                  {card.cta}
                  <ArrowRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
