import type { Metadata } from "next";
import { PageHero } from "@/components/website/PageHero";
import { ContactForm } from "@/components/website/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Enrich Hair & Beauty placeholder information and frontend enquiry form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Begin a conversation <span className="italic text-gold">with Enrich.</span></>}
        description="Use the demonstration form to prepare an enquiry. It does not send email or store data."
      />
      <section className="bg-ivory px-6 py-20 md:px-10 lg:px-14 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Send an enquiry</p>
            <h2 className="mt-4 font-serif text-4xl text-charcoal md:text-5xl">How can we help?</h2>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
          <aside className="h-fit border border-border bg-[#efebe3] p-7 md:p-9">
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Business information</p>
            <dl className="mt-7 divide-y divide-border text-sm">
              <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                <dt className="text-muted">Address</dt>
                <dd className="text-charcoal">Placeholder — pending confirmation</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                <dt className="text-muted">Phone</dt>
                <dd className="text-charcoal">Placeholder — pending confirmation</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                <dt className="text-muted">Email</dt>
                <dd className="text-charcoal">Placeholder — pending confirmation</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                <dt className="text-muted">Hours</dt>
                <dd className="text-charcoal">Placeholder — pending confirmation</dd>
              </div>
              <div className="grid gap-2 py-5 sm:grid-cols-[120px_1fr]">
                <dt className="text-muted">Social profiles</dt>
                <dd className="text-charcoal">Placeholder — pending confirmation</dd>
              </div>
            </dl>
            <div className="mt-7 border border-dashed border-gold p-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#9b7e50]">Map area</p>
              <p className="mt-3 text-sm leading-6 text-muted">
                A configurable map will appear here after a confirmed salon address is supplied.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
