import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceFeatureGrid from "../../components/wlr-templates-service-areas-service-feature-grid";
import WlrTemplatesServiceAreasCoverageWithBeforeAfter from "../../components/wlr-templates-service-areas-coverage-with-before-after";
import WlrTemplatesServiceAreasConversionBand from "../../components/wlr-templates-service-areas-conversion-band";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas by Daniell's Auto Care",
  description:
    "Discover wlr templates/service areas with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceFeatureGrid />
      <WlrTemplatesServiceAreasCoverageWithBeforeAfter />
      <WlrTemplatesServiceAreasConversionBand />
    </>
  );
}