import type { Metadata } from "next";
import ServicesHero from "../components/services-hero";
import ServicesServiceCatalog from "../components/services-service-catalog";
import ServicesBeforeAfterPairs from "../components/services-before-after-pairs";
import ServicesFleetFeature from "../components/services-fleet-feature";
import ServicesServiceQuoteForm from "../components/services-service-quote-form";
import ServicesServiceAreaFaq from "../components/services-service-area-faq";

export const metadata: Metadata = {
  title: "Auto Detailing Services Northern NJ | Daniell's HQ",
  description:
    "Discover auto detailing services northern nj with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function ServicesPage() {
  return (
    <div className="bg-black text-white">
      <ServicesHero />
      <ServicesServiceCatalog />
      <ServicesBeforeAfterPairs />
      <ServicesFleetFeature />
      <ServicesServiceQuoteForm />
      <ServicesServiceAreaFaq />
    </div>
  );
}
