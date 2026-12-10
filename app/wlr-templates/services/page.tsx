import type { Metadata } from "next";
import WlrTemplatesServicesHero from "../../components/wlr-templates-services-hero";
import WlrTemplatesServicesServiceFeatureGrid from "../../components/wlr-templates-services-service-feature-grid";
import WlrTemplatesServicesServiceProofAndRelatedLinks from "../../components/wlr-templates-services-service-proof-and-related-links";
import WlrTemplatesServicesQuoteCta from "../../components/wlr-templates-services-quote-cta";

export const metadata: Metadata = {
  title: "Wlr Templates/Services by Daniell's Auto Care - HQ",
  description:
    "Discover wlr templates/services with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServicesPage() {
  return (
    <>
      <WlrTemplatesServicesHero />
      <WlrTemplatesServicesServiceFeatureGrid />
      <WlrTemplatesServicesServiceProofAndRelatedLinks />
      <WlrTemplatesServicesQuoteCta />
    </>
  );
}
