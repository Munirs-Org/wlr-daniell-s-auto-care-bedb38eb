import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogEditorialServiceIndex from "../components/blog-editorial-service-index";
import BlogPairedJobProof from "../components/blog-paired-job-proof";
import BlogFleetFeature from "../components/blog-fleet-feature";
import BlogDetailingQuoteForm from "../components/blog-detailing-quote-form";
import BlogServiceAreaAccordion from "../components/blog-service-area-accordion";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Blog: Daniell's Auto Care HQ",
  description:
    "Discover mobile auto detailing blog with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogEditorialServiceIndex />
      <BlogPairedJobProof />
      <BlogFleetFeature />
      <BlogDetailingQuoteForm />
      <BlogServiceAreaAccordion />
    </>
  );
}
