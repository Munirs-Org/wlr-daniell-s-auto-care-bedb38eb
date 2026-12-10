import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutServiceFeatures from "../components/about-service-features";
import AboutJobComparison from "../components/about-job-comparison";
import AboutFleetFeature from "../components/about-fleet-feature";
import AboutQuoteForm from "../components/about-quote-form";
import AboutServiceAreaFaq from "../components/about-service-area-faq";
import AboutQuoteCta from "../components/about-quote-cta";

export const metadata: Metadata = {
  title: "About Daniell's Auto Care | Daniell's Auto Care HQ",
  description:
    "Discover about daniell's auto care with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutServiceFeatures />
      <AboutJobComparison />
      <AboutFleetFeature />
      <AboutQuoteForm />
      <AboutServiceAreaFaq />
      <AboutQuoteCta />
    </>
  );
}
