import HomeFleetQuoteBand from "./components/home-fleet-quote-band";
import HomeHero from "./components/home-hero";
import HomePairedDetailingProof from "./components/home-paired-detailing-proof";
import HomeQuoteRequestForm from "./components/home-quote-request-form";
import HomeServiceAreaAccordion from "./components/home-service-area-accordion";
import HomeServiceFeatureGrid from "./components/home-service-feature-grid";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceFeatureGrid />
      <HomePairedDetailingProof />
      <HomeFleetQuoteBand />
      <HomeQuoteRequestForm />
      <HomeServiceAreaAccordion />
    </>
  );
}
