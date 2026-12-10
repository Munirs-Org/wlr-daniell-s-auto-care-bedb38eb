import type { Metadata } from "next";
import ContactHero from "../components/contact-hero";
import ContactServiceFeatures from "../components/contact-service-features";
import ContactBeforeAfter from "../components/contact-before-after";
import ContactFleetFeature from "../components/contact-fleet-feature";
import ContactQuoteForm from "../components/contact-quote-form";
import ContactServiceAreaFaq from "../components/contact-service-area-faq";

export const metadata: Metadata = {
  title: "Contact Daniell's Auto Care by Daniell's Auto Care",
  description:
    "Discover contact daniell's auto care with Daniell's Auto Care. Featuring verified standards and dedicated client care in Basking Ridge. Call us now.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactServiceFeatures />
      <ContactBeforeAfter />
      <ContactFleetFeature />
      <ContactQuoteForm />
      <ContactServiceAreaFaq />
    </>
  );
}
