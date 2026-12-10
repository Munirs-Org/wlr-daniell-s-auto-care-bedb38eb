import type { Metadata } from "next";
import ContactQuoteHero from "../components/contact-quote-hero";
import ContactProofPair from "../components/contact-proof-pair";
import ContactServiceLinks from "../components/contact-service-links";
import ContactQuoteCta from "../components/contact-quote-cta";
import ContactCoverage from "../components/contact-coverage";

export const metadata: Metadata = {
  title: "Contact Daniell's Auto Care by Daniell's Auto Care",
  description:
    "Discover contact daniell's auto care with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactQuoteHero />
      <ContactProofPair />
      <ContactServiceLinks />
      <ContactQuoteCta />
      <ContactCoverage />
    </>
  );
}
