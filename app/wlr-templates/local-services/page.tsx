import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceFeatureGrid from "../../components/wlr-templates-local-services-service-feature-grid";
import WlrTemplatesLocalServicesJobProofAndFleet from "../../components/wlr-templates-local-services-job-proof-and-fleet";
import WlrTemplatesLocalServicesServiceAreaFaq from "../../components/wlr-templates-local-services-service-area-faq";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Local Services | Daniell's Auto Care",
  description:
    "Discover wlr templates/local services with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceFeatureGrid />
      <WlrTemplatesLocalServicesJobProofAndFleet />
      <WlrTemplatesLocalServicesServiceAreaFaq />
    </>
  );
}