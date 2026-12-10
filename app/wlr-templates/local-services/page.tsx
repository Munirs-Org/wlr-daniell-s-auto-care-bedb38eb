import type { Metadata } from "next";
import WlrTemplatesLocalServicesHero from "../../components/wlr-templates-local-services-hero";
import WlrTemplatesLocalServicesServiceCardGrid from "../../components/wlr-templates-local-services-service-card-grid";
import WlrTemplatesLocalServicesBeforeAfterProof from "../../components/wlr-templates-local-services-before-after-proof";
import WlrTemplatesLocalServicesCta from "../../components/wlr-templates-local-services-cta";

export const metadata: Metadata = {
  title: "Wlr Templates/Local Services | Daniell's Auto Care",
  description:
    "Discover wlr templates/local services with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesLocalServicesPage() {
  return (
    <>
      <WlrTemplatesLocalServicesHero />
      <WlrTemplatesLocalServicesServiceCardGrid />
      <WlrTemplatesLocalServicesBeforeAfterProof />
      <WlrTemplatesLocalServicesCta />
    </>
  );
}
