import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServiceFeatureGrid from "../components/service-areas-service-feature-grid";
import ServiceAreasBeforeAfterGallery from "../components/service-areas-before-after-gallery";
import ServiceAreasFleetFeature from "../components/service-areas-fleet-feature";
import ServiceAreasZipQuoteForm from "../components/service-areas-zip-quote-form";
import ServiceAreasCoverageFaq from "../components/service-areas-coverage-faq";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Service Areas | Daniell's HQ",
  description:
    "Discover mobile auto detailing service areas with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasServiceFeatureGrid />
      <ServiceAreasBeforeAfterGallery />
      <ServiceAreasFleetFeature />
      <ServiceAreasZipQuoteForm />
      <ServiceAreasCoverageFaq />
    </>
  );
}
