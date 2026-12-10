import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogDetailingReadingIndex from "../components/blog-detailing-reading-index";
import BlogPairedDetailingProof from "../components/blog-paired-detailing-proof";
import BlogFleetEditorialCallout from "../components/blog-fleet-editorial-callout";
import BlogQuoteBand from "../components/blog-quote-band";
import BlogCoverageNote from "../components/blog-coverage-note";

export const metadata: Metadata = {
  title: "Mobile Auto Detailing Blog: Daniell's Auto Care HQ",
  description:
    "Discover mobile auto detailing blog with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogDetailingReadingIndex />
      <BlogPairedDetailingProof />
      <BlogFleetEditorialCallout />
      <BlogQuoteBand />
      <BlogCoverageNote />
    </>
  );
}
