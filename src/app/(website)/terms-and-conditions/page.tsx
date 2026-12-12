import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { PolicyContent, PolicySection } from "../PolicyContent";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Placeholder terms and conditions for Enrich Hair & Beauty.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Terms & conditions"
        title={<>Website terms, <span className="italic text-gold">clearly explained.</span></>}
        description="This is placeholder policy content requiring approval from the salon and relevant legal advisers."
        theme="light"
      />
      <PolicyContent>
        <PolicySection title="Website use">
          <p>
            This website provides general service information and an appointment
            demonstration. It must not be understood as a live booking or confirmed
            availability system.
          </p>
        </PolicySection>
        <PolicySection title="Service information">
          <p>
            Service descriptions, durations and prices are sample content pending
            salon approval. Suitability and final inclusions should be confirmed
            before an appointment.
          </p>
        </PolicySection>
        <PolicySection title="Booking requests">
          <p>
            Submitting the demonstration booking form does not create an appointment,
            send an email or reserve a salon time.
          </p>
        </PolicySection>
        <PolicySection title="Intellectual property">
          <p>
            Approved brand assets, photography and website content must be subject
            to a final ownership and usage review before commercial publication.
          </p>
        </PolicySection>
        <PolicySection title="Policy review">
          <p>
            Final website terms, exclusions, liability provisions and governing law
            require confirmation from the business and appropriate professional advice.
          </p>
        </PolicySection>
      </PolicyContent>
    </>
  );
}
