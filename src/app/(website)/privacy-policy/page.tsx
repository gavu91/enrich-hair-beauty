import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { PolicyContent, PolicySection } from "../PolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Placeholder privacy policy information for Enrich Hair & Beauty.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy policy"
        title={<>How information is <span className="italic text-gold">handled.</span></>}
        description="This is structured placeholder policy content pending legal and business review."
        theme="light"
      />
      <PolicyContent>
        <PolicySection title="Information collected">
          <p>
            Before launch, the approved policy should describe information collected
            through contact, booking and future account features. This demonstration
            currently does not submit or store form information.
          </p>
        </PolicySection>
        <PolicySection title="Use of information">
          <p>
            The final policy should explain the purposes for collection, including
            enquiry handling, appointment administration, service improvement and
            legal compliance where applicable.
          </p>
        </PolicySection>
        <PolicySection title="Storage and retention">
          <p>
            Storage providers, retention periods, security practices and access
            controls must be confirmed before personal information is collected.
          </p>
        </PolicySection>
        <PolicySection title="Your choices">
          <p>
            The approved policy should explain how individuals may request access,
            correction or deletion of their personal information, subject to legal
            obligations and verification requirements.
          </p>
        </PolicySection>
        <PolicySection title="Contact and review">
          <p>
            A confirmed business contact method and review date must replace this
            placeholder text before publication.
          </p>
        </PolicySection>
      </PolicyContent>
    </>
  );
}
