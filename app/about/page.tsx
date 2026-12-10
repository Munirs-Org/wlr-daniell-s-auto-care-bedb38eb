import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutServiceFeatureStack from "../components/about-service-feature-stack";
import AboutBeforeAfterPairs from "../components/about-before-after-pairs";
import AboutFleetFeature from "../components/about-fleet-feature";
import AboutQuoteBand from "../components/about-quote-band";
import AboutCoverageSummary from "../components/about-coverage-summary";

export const metadata: Metadata = {
  title: "About Daniell's Auto Care | Daniell's Auto Care HQ",
  description:
    "Discover about daniell's auto care with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutServiceFeatureStack />
      <AboutBeforeAfterPairs />
      <AboutFleetFeature />
      <AboutQuoteBand />
      <AboutCoverageSummary />
    </>
  );
}
