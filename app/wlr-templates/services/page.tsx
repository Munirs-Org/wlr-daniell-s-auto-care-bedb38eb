import type { Metadata } from "next";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesServiceFeaturesProof from "../../components/wlr-templates-services-service-features-proof";
import WlrTemplatesServicesServiceQuoteForm from "../../components/wlr-templates-services-service-quote-form";
import WlrTemplatesServicesServiceFaq from "../../components/wlr-templates-services-service-faq";

export const metadata: Metadata = {
  title: "Wlr Templates/Services by Daniell's Auto Care - HQ",
  description:
    "Discover wlr templates/services with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServicesPage() {
  return (
    <div className="flex flex-col gap-6 bg-black text-white">
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesServiceFeaturesProof />
      <WlrTemplatesServicesServiceQuoteForm />
      <WlrTemplatesServicesServiceFaq />
    </div>
  );
}
