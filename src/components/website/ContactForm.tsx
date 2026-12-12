"use client";

import { FormEvent, useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values = {
      name: String(form.get("name") ?? "").trim(),
      email: String(form.get("email") ?? "").trim(),
      phone: String(form.get("phone") ?? "").trim(),
      subject: String(form.get("subject") ?? "").trim(),
      message: String(form.get("message") ?? "").trim(),
    };
    const nextErrors: FormErrors = {};

    if (values.name.length < 2) nextErrors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (values.phone.length < 8) nextErrors.phone = "Please enter a valid mobile or phone number.";
    if (!values.subject) nextErrors.subject = "Please select an enquiry type.";
    if (values.message.length < 10) {
      nextErrors.message = "Please add a little more detail to your message.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
      event.currentTarget.reset();
    }
  };

  if (submitted) {
    return (
      <div role="status" className="border border-gold bg-ivory p-8 md:p-10">
        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
          Frontend demonstration
        </p>
        <h2 className="mt-4 font-serif text-4xl text-charcoal">Your enquiry is ready.</h2>
        <p className="mt-5 max-w-lg text-sm leading-7 text-muted">
          This form has not sent an email or transmitted your details. Backend
          contact handling will be integrated only after approval.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-7 border-b border-gold pb-1 text-[9px] font-semibold uppercase tracking-[0.16em]"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldClass =
    "mt-2 min-h-12 w-full border border-border bg-white px-4 text-sm text-charcoal outline-none";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          Full name
          <input name="name" autoComplete="name" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
          {errors.name ? <span id="name-error" className="mt-2 block text-xs normal-case tracking-normal text-red-700">{errors.name}</span> : null}
        </label>
        <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          Email address
          <input name="email" type="email" autoComplete="email" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
          {errors.email ? <span id="email-error" className="mt-2 block text-xs normal-case tracking-normal text-red-700">{errors.email}</span> : null}
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          Phone number
          <input name="phone" type="tel" autoComplete="tel" className={fieldClass} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />
          {errors.phone ? <span id="phone-error" className="mt-2 block text-xs normal-case tracking-normal text-red-700">{errors.phone}</span> : null}
        </label>
        <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
          Enquiry type
          <select name="subject" className={fieldClass} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? "subject-error" : undefined} defaultValue="">
            <option value="" disabled>Select an option</option>
            <option value="Appointment">Appointment</option>
            <option value="Services">Services</option>
            <option value="Pricing">Pricing</option>
            <option value="General">General enquiry</option>
          </select>
          {errors.subject ? <span id="subject-error" className="mt-2 block text-xs normal-case tracking-normal text-red-700">{errors.subject}</span> : null}
        </label>
      </div>
      <label className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
        Message
        <textarea name="message" rows={6} className={`${fieldClass} py-4`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />
        {errors.message ? <span id="message-error" className="mt-2 block text-xs normal-case tracking-normal text-red-700">{errors.message}</span> : null}
      </label>
      <button
        type="submit"
        className="inline-flex min-h-14 items-center justify-center border border-gold bg-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-obsidian"
      >
        Prepare enquiry
      </button>
    </form>
  );
}
