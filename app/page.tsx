import HomeBeforeAfterProof from "./components/home-before-after-proof";
import HomeCoverageFaq from "./components/home-coverage-faq";
import HomeFleetCta from "./components/home-fleet-cta";
import HomeHero from "./components/home-hero";
import HomeQuoteForm from "./components/home-quote-form";
import HomeServiceFeatureStack from "./components/home-service-feature-stack";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceFeatureStack />
      <HomeBeforeAfterProof />
      <HomeFleetCta />
      <HomeQuoteForm />
      <HomeCoverageFaq />
    </>
  );
}
