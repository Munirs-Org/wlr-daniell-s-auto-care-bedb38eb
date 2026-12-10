import type { Metadata } from "next";
import GalleryHero from "../components/gallery-hero";
import GalleryServiceFeatures from "../components/gallery-service-features";
import GalleryPairedJobGallery from "../components/gallery-paired-job-gallery";
import GalleryFleetPhotoFeature from "../components/gallery-fleet-photo-feature";
import GalleryQuoteForm from "../components/gallery-quote-form";
import GalleryServiceAreaFaq from "../components/gallery-service-area-faq";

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
      <GalleryPairedJobGallery />
      <GalleryFleetPhotoFeature />
      <GalleryQuoteForm />
      <GalleryServiceAreaFaq />
    </>
  );
}
