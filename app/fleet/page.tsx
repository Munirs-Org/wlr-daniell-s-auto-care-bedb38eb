import type { Metadata } from "next";
import FleetHero from "../components/fleet-hero";
import FleetRuledServiceGrid from "../components/fleet-ruled-service-grid";
import FleetBeforeAfterPair from "../components/fleet-before-after-pair";
import FleetChecklist from "../components/fleet-checklist";
import FleetQuoteForm from "../components/fleet-quote-form";
import FleetCoverageFaq from "../components/fleet-coverage-faq";

export const metadata: Metadata = {
  title: "Daniell's: Mobile Fleet Detailing Northern NJ (HQ)",
  description:
    "Discover mobile fleet detailing northern nj with Daniell's Auto Care. Delivering dependable quality and verified care in Basking Ridge. Call us now.",
};

export default function FleetPage() {
  return (
    <>
      <FleetHero />
      <FleetRuledServiceGrid />
      <FleetBeforeAfterPair />
      <FleetChecklist />
      <FleetQuoteForm />
      <FleetCoverageFaq />
    </>
  );
}
