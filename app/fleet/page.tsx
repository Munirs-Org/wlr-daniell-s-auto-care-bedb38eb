import type { Metadata } from "next";
import FleetHero from "../components/fleet-hero";
import FleetServiceFeature from "../components/fleet-service-feature";
import FleetBeforeAfter from "../components/fleet-before-after";
import FleetNumberedChecklist from "../components/fleet-numbered-checklist";
import FleetQuoteForm from "../components/fleet-quote-form";
import FleetSplitFaq from "../components/fleet-split-faq";

export const metadata: Metadata = {
  title: "Daniell's: Mobile Fleet Detailing Northern NJ (HQ)",
  description:
    "Discover mobile fleet detailing northern nj with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function FleetPage() {
  return (
    <>
      <FleetHero />
      <FleetServiceFeature />
      <FleetBeforeAfter />
      <FleetNumberedChecklist />
      <FleetQuoteForm />
      <FleetSplitFaq />
    </>
  );
}
