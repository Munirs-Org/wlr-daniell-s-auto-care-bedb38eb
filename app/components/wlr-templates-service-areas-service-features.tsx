import Link from "next/link";
import {
  Car,
  Sparkles,
  Armchair,
  Layers,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

type ServiceCard = {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

const services: ServiceCard[] = [
  {
    title: "Car Detailing",
    description:
      "A complete interior and exterior reset, performed at your driveway or workplace.",
    href: "/services/car-detailing",
    icon: Car,
  },
  {
    title: "Ceramic Coating",
    description:
      "Long-lasting hydrophobic protection that keeps paint glossing between washes.",
    href: "/services/ceramic-coating",
    icon: Sparkles,
  },
  {
    title: "Interior Detailing",
    description:
      "Deep-cleaned cabins, conditioned surfaces, and fresh air, without a shop visit.",
    href: "/services/interior-detailing",
    icon: Armchair,
  },
  {
    title: "Paint Correction",
    description:
      "Machine polishing that removes swirls and light scratches before protection.",
    href: "/services/paint-correction",
    icon: Layers,
  },
  {
    title: "Paint Protection Film",
    description:
      "Clear, self-healing film guarding high-impact panels from chips and road debris.",
    href: "/services/paint-protection-film",
    icon: ShieldCheck,
  },
];

export default function WlrTemplatesServiceAreasServiceFeatures() {
  return (
    <section
      id="area-services"
      aria-labelledby="area-services-heading"
      className="bg-[var(--background)] py-[clamp(40px,3.75vw,72px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--primary)]">
            What We Bring to You
          </p>
          <h2
            id="area-services-heading"
            className="mt-2 text-balance text-3xl font-bold text-white"
          >
            Mobile Detailing Services
          </h2>
          <p className="mt-3 text-base font-normal text-[var(--color-border,#d6d3cb)]">
            Find the right service for your vehicle, from cabin cleanup to paint
            protection.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.title}
                href={service.href}
                aria-label={service.title}
                className="group relative flex h-full min-w-0 flex-col rounded-[var(--radius-lg,14px)] border border-white/10 bg-[var(--color-surface,#171513)] p-6 transition-colors hover:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] motion-reduce:transition-none"
              >
                <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5">
                  <Icon className="h-5 w-5 text-white" aria-hidden />
                </span>
                <h3 className="line-clamp-2 text-balance text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-base font-normal text-[var(--color-border,#d6d3cb)]">
                  {service.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-white">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    aria-hidden
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
