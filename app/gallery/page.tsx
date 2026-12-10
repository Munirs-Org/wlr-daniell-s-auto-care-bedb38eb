import type { Metadata } from "next";
import GalleryHero from "../components/gallery-hero";
import GalleryServiceFeatures from "../components/gallery-service-features";
import GalleryBeforeAfterPairs from "../components/gallery-before-after-pairs";
import GalleryFleetBand from "../components/gallery-fleet-band";
import GalleryQuoteRequest from "../components/gallery-quote-request";
import GalleryCoverageCta from "../components/gallery-coverage-cta";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Gallery: Daniell's Auto Care",
  description:
    "Discover mobile auto detailing gallery with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function GalleryPage() {
  return (
    <>
      <GalleryHero />
      <GalleryServiceFeatures />
      <GalleryBeforeAfterPairs />
      <GalleryFleetBand />
      <GalleryQuoteRequest />
      <GalleryCoverageCta />
    </>
  );
}
