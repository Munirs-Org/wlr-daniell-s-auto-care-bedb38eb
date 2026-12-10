import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasServiceFeatureStack from "../components/service-areas-service-feature-stack";
import ServiceAreasPairedJobProof from "../components/service-areas-paired-job-proof";
import ServiceAreasFleetFeature from "../components/service-areas-fleet-feature";
import ServiceAreasServiceAreaQuoteForm from "../components/service-areas-service-area-quote-form";
import ServiceAreasServiceAreaAccordion from "../components/service-areas-service-area-accordion";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Service Areas | Daniell's HQ",
  description:
    "Discover mobile auto detailing service areas with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasServiceFeatureStack />
      <ServiceAreasPairedJobProof />
      <ServiceAreasFleetFeature />
      <ServiceAreasServiceAreaQuoteForm />
      <ServiceAreasServiceAreaAccordion />
    </>
  );
}
