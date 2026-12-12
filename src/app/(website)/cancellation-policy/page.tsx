import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { PolicyContent, PolicySection } from "../PolicyContent";

export const metadata: Metadata = {
  title: "Cancellation Policy",
  description: "Placeholder cancellation policy for Enrich Hair & Beauty.",
};

export default function CancellationPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Cancellation policy"
        title={<>Changes, notice & <span className="italic text-gold">arrivals.</span></>}
        description="This cancellation structure is a placeholder and is not an approved salon policy."
        theme="light"
      />
      <PolicyContent>
        <PolicySection title="Appointments">
          <p>
            The final appointment policy should clearly explain advance notice,
            available rescheduling methods and any exceptions approved by the salon.
          </p>
        </PolicySection>
        <PolicySection title="Cancellations">
          <p>
            Cancellation notice periods and any applicable fees have not been confirmed.
            Customers should not rely on this placeholder for an actual appointment.
          </p>
        </PolicySection>
        <PolicySection title="Rescheduling">
          <p>
            Rescheduling arrangements should identify a contact method and time limits
            once real appointments are enabled.
          </p>
        </PolicySection>
        <PolicySection title="Late arrival">
          <p>
            The salon must approve its approach to late arrival, adjusted duration,
            treatment limitations and rescheduling.
          </p>
        </PolicySection>
        <PolicySection title="No-shows">
          <p>
            No-show expectations and any charges remain to be confirmed. This website
            does not currently create enforceable appointment obligations.
          </p>
        </PolicySection>
      </PolicyContent>
    </>
  );
}
