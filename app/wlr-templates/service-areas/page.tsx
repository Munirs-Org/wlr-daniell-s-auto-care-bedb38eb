import type { Metadata } from "next";
import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceFeatures from "../../components/wlr-templates-service-areas-service-features";
import WlrTemplatesServiceAreasProofAndFleet from "../../components/wlr-templates-service-areas-proof-and-fleet";
import WlrTemplatesServiceAreasQuoteAndAreaFaq from "../../components/wlr-templates-service-areas-quote-and-area-faq";

export const metadata: Metadata = {
  title: "Wlr Templates/Service Areas by Daniell's Auto Care",
  description:
    "Discover wlr templates/service areas with Daniell's Auto Care. Featuring verified standards and dedicated client care in Northern NJ. Call us now.",
  robots: { index: false, follow: false },
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <div className="bg-black text-white">
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceFeatures />
      <WlrTemplatesServiceAreasProofAndFleet />
      <WlrTemplatesServiceAreasQuoteAndAreaFaq />
    </div>
  );
}
