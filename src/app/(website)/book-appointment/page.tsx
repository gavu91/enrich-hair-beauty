import type { Metadata } from "next";
import { Suspense } from "react";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { PageHero } from "@/components/website/PageHero";

export const metadata: Metadata = {
  title: "Book Appointment",
  description:
    "Create a pending appointment request in the Enrich Hair & Beauty frontend demonstration.",
};

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book an appointment"
        title={<>Your time, <span className="italic text-gold">thoughtfully arranged.</span></>}
        description="Build a sample appointment request in six clear steps. This demonstration does not confirm availability or create a live booking."
      />
      <section className="bg-ivory px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-14 lg:py-20">
        <Suspense
          fallback={
            <p className="mx-auto max-w-[1440px] border border-border bg-white p-8 text-sm text-muted">
              Preparing the booking demonstration…
            </p>
          }
        >
          <BookingWizard />
        </Suspense>
      </section>
    </>
  );
}
