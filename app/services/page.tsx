import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesServiceFeatureGrid from "../components/services-service-feature-grid";
import ServicesBeforeAfterPairs from "../components/services-before-after-pairs";
import ServicesFleetFeature from "../components/services-fleet-feature";
import ServicesServiceQuoteForm from "../components/services-service-quote-form";
import ServicesCoverageCta from "../components/services-coverage-cta";

export const metadata: Metadata = {
  title: "Auto Detailing Services Northern NJ | Daniell's HQ",
  description:
    "Discover auto detailing services northern nj with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesServiceFeatureGrid />
      <ServicesBeforeAfterPairs />
      <ServicesFleetFeature />
      <ServicesServiceQuoteForm />
      <ServicesCoverageCta />
    </>
  );
}
