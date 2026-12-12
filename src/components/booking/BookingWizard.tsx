"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { BookingCalendar } from "@/components/booking/BookingCalendar";
import { Button, PrimaryLink } from "@/components/ui/PrimaryButton";
import { serviceCategories, services } from "@/data/services";
import { staffMembers } from "@/data/secondary";
import {
  getDemoTimeSlots,
  type SlotStatus,
} from "@/lib/booking-availability";
import type { Service, ServiceCategoryId } from "@/types/content";

const steps = [
  "Services",
  "Staff",
  "Date & time",
  "Your details",
  "Review",
  "Request",
] as const;

interface CustomerDetails {
  fullName: string;
  email: string;
  mobile: string;
  notes: string;
}

interface BookingState {
  serviceSlugs: string[];
  staffId: string;
  date: string;
  time: string;
  customer: CustomerDetails;
}

interface CustomerErrors {
  fullName?: string;
  email?: string;
  mobile?: string;
}

const initialBooking: BookingState = {
  serviceSlugs: [],
  staffId: "any",
  date: "",
  time: "",
  customer: { fullName: "", email: "", mobile: "", notes: "" },
};

function getInitialBooking(serviceSlug?: string): BookingState {
  const serviceExists = services.some((service) => service.slug === serviceSlug);
  return {
    ...initialBooking,
    serviceSlugs: serviceExists && serviceSlug ? [serviceSlug] : [],
  };
}

const statusLabels: Record<SlotStatus, string> = {
  available: "Available",
  booked: "Booked",
  expired: "Expired",
  blocked: "Blocked",
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateCustomer(customer: CustomerDetails): CustomerErrors {
  const errors: CustomerErrors = {};
  if (customer.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!isValidEmail(customer.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (customer.mobile.replace(/\D/g, "").length < 8) {
    errors.mobile = "Enter a valid mobile number.";
  }
  return errors;
}

function formatSelectedDate(value: string): string {
  if (!value) return "Not selected";
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-AU", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function BookingStepLabel({
  index,
  current,
  label,
}: {
  index: number;
  current: number;
  label: string;
}) {
  const complete = index < current;
  return (
    <li
      aria-current={index === current ? "step" : undefined}
      className={`flex min-w-0 flex-1 items-center gap-2 ${
        index < steps.length - 1 ? "after:mt-[-18px] after:h-px after:flex-1 after:bg-border after:content-['']" : ""
      }`}
    >
      <span
        className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border text-[10px] ${
          index === current
            ? "border-obsidian bg-obsidian text-ivory"
            : complete
              ? "border-gold bg-gold text-obsidian"
              : "border-border bg-ivory text-muted"
        }`}
      >
        {complete ? "✓" : index + 1}
      </span>
      <span className={`hidden text-[9px] uppercase tracking-[0.12em] sm:block ${index === current ? "font-semibold text-charcoal" : "text-muted"}`}>
        {label}
      </span>
    </li>
  );
}

export function BookingWizard() {
  const searchParams = useSearchParams();
  const initialServiceSlug = searchParams.get("service") ?? undefined;
  const initialService = services.find(
    (service) => service.slug === initialServiceSlug,
  );
  const [step, setStep] = useState(0);
  const [booking, setBooking] = useState<BookingState>(() =>
    getInitialBooking(initialServiceSlug),
  );
  const [serviceCategory, setServiceCategory] = useState<ServiceCategoryId>(
    initialService?.categoryId ?? "hair",
  );
  const [formErrors, setFormErrors] = useState<CustomerErrors>({});
  const [stepError, setStepError] = useState("");
  const [now, setNow] = useState<Date | null>(null);
  const [calendarMonth, setCalendarMonth] = useState<Date | null>(null);
  const [requestNumber, setRequestNumber] = useState("");
  const bookingContentRef = useRef<HTMLDivElement>(null);
  const previousStepRef = useRef(step);

  useEffect(() => {
    const updateCurrentTime = () => {
      const current = new Date();
      setNow(current);
      setCalendarMonth((month) =>
        month ?? new Date(current.getFullYear(), current.getMonth(), 1),
      );
    };

    updateCurrentTime();
    const intervalId = window.setInterval(updateCurrentTime, 30_000);
    return () => window.clearInterval(intervalId);
  }, []);
  useEffect(() => {
    if (previousStepRef.current === step) return;
    previousStepRef.current = step;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    bookingContentRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    const heading = document.getElementById(
      step === 5 ? "booking-confirmation-title" : "booking-step-title",
    );
    heading?.focus({ preventScroll: true });
  }, [step]);
  const today = useMemo(() => {
    if (!now) return null;
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, [now]);

  const selectedServices = useMemo(
    () => services.filter((service) => booking.serviceSlugs.includes(service.slug)),
    [booking.serviceSlugs],
  );
  const selectedStaff =
    staffMembers.find((staff) => staff.id === booking.staffId) ?? staffMembers[0];
  const totalDuration = selectedServices.reduce(
    (total, service) => total + service.durationMinutes,
    0,
  );
  const totalPrice = selectedServices.reduce(
    (total, service) => total + service.indicativePrice,
    0,
  );
  const slots = useMemo(() => {
    if (!booking.date || !now) return [];
    return getDemoTimeSlots(booking.date, booking.staffId, now);
  }, [booking.date, booking.staffId, now]);

  const updateBooking = (updates: Partial<BookingState>) => {
    setBooking((current) => ({ ...current, ...updates }));
    setStepError("");
  };

  const toggleService = (service: Service) => {
    const isSelected = booking.serviceSlugs.includes(service.slug);
    updateBooking({
      serviceSlugs: isSelected
        ? booking.serviceSlugs.filter((slug) => slug !== service.slug)
        : [...booking.serviceSlugs, service.slug],
    });
  };

  const updateCustomer = (field: keyof CustomerDetails, value: string) => {
    setBooking((current) => ({
      ...current,
      customer: { ...current.customer, [field]: value },
    }));
    setFormErrors((current) => ({ ...current, [field]: undefined }));
    setStepError("");
  };

  const validateStep = (): boolean => {
    setStepError("");
    if (step === 0 && booking.serviceSlugs.length === 0) {
      setStepError("Choose at least one service to continue.");
      return false;
    }
    if (step === 1 && !booking.staffId) {
      setStepError("Choose a staff preference to continue.");
      return false;
    }
    if (step === 2) {
      if (!booking.date || !booking.time) {
        setStepError("Choose an available date and time to continue.");
        return false;
      }
      const selectedSlot = getDemoTimeSlots(
        booking.date,
        booking.staffId,
        new Date(),
      ).find((slot) => slot.time === booking.time);
      if (!selectedSlot || selectedSlot.status !== "available") {
        setStepError("That time is no longer available in this demonstration. Select another slot.");
        return false;
      }
    }
    if (step === 3) {
      const errors = validateCustomer(booking.customer);
      setFormErrors(errors);
      if (Object.keys(errors).length > 0) {
        setStepError("Check the highlighted details and try again.");
        return false;
      }
    }
    return true;
  };

  const continueStep = () => {
    if (!validateStep()) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const submitRequest = () => {
    if (!validateStep()) return;
    const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
    setRequestNumber(`ENR-DEMO-${suffix}`);
    setStep(5);
  };

  const updateMonth = (nextMonth: Date) => {
    setCalendarMonth(new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1));
  };

  const categoryServices = services.filter(
    (service) => service.categoryId === serviceCategory,
  );
  const fieldClass =
    "mt-2 min-h-12 w-full border border-border bg-white px-4 text-sm text-charcoal";

  return (
    <div ref={bookingContentRef} className="mx-auto max-w-[1440px] scroll-mt-24">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-5 border border-gold/60 bg-[#f1ede4] p-5 md:items-center md:p-6">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#927448]">
            Demonstration booking
          </p>
          <p className="mt-2 max-w-3xl text-xs leading-6 text-muted">
            Availability and sample staff are not live. This frontend flow does not
            reserve a time, create an appointment or send an email.
          </p>
        </div>
        <span className="border border-gold px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#816844]">
          Request only
        </span>
      </div>

      {step < 5 ? (
        <>
        <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#927448] sm:hidden">
          Step {step + 1} of 6 · {steps[step]}
        </p>
        <ol aria-label="Appointment request progress" className="mb-9 flex items-start">
          {steps.map((label, index) => (
            <BookingStepLabel
              key={label}
              index={index}
              current={step}
              label={label}
            />
          ))}
        </ol>
        </>
      ) : null}

      {step === 0 ? (
        <section aria-labelledby="booking-step-title" className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <StepHeading
              number="01"
              title="Choose your services"
              description="Select one or more services. Prices and timings shown are sample estimates."
            />
            <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Service categories">
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={serviceCategory === category.id}
                  onClick={() => setServiceCategory(category.id)}
                  className={`min-h-11 border px-4 text-[9px] font-semibold uppercase tracking-[0.12em] ${
                    serviceCategory === category.id
                      ? "border-obsidian bg-obsidian text-ivory"
                      : "border-border bg-white text-muted"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {categoryServices.map((service) => {
                const selected = booking.serviceSlugs.includes(service.slug);
                return (
                  <button
                    key={service.slug}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleService(service)}
                    className={`grid w-full grid-cols-[28px_1fr_auto] items-start gap-4 border p-5 text-left transition-colors sm:grid-cols-[28px_1fr_auto_auto] sm:items-center ${
                      selected ? "border-gold bg-[#faf7f0]" : "border-border bg-white hover:border-gold/70"
                    }`}
                  >
                    <span className={`mt-1 flex h-5 w-5 items-center justify-center border text-xs ${selected ? "border-obsidian bg-obsidian text-ivory" : "border-border"}`}>
                      {selected ? "✓" : ""}
                    </span>
                    <span>
                      <span className="block font-serif text-2xl text-charcoal">{service.name}</span>
                      <span className="mt-2 block text-xs leading-6 text-muted">{service.description}</span>
                    </span>
                    <span className="text-right font-serif text-xl text-charcoal">${service.indicativePrice}</span>
                    <span className="col-start-2 text-[9px] uppercase tracking-[0.12em] text-muted sm:col-auto">
                      {service.durationMinutes} min · AUD indicative
                    </span>
                  </button>
                );
              })}
            </div>
            {stepError ? <p role="alert" className="mt-4 text-sm text-red-700">{stepError}</p> : null}
          </div>
          <BookingSummary
            services={selectedServices}
            totalDuration={totalDuration}
            totalPrice={totalPrice}
            compact
          />
        </section>
      ) : null}

      {step === 1 ? (
        <section aria-labelledby="booking-step-title">
          <StepHeading
            number="02"
            title="Choose your staff preference"
            description="Staff names are sample profiles only. You can also leave the choice to the salon."
          />
          <div className="grid gap-4 md:grid-cols-2">
            {staffMembers.map((staff) => {
              const selected = booking.staffId === staff.id;
              return (
                <button
                  key={staff.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => updateBooking({ staffId: staff.id, time: "" })}
                  className={`flex min-h-32 items-center gap-5 border p-6 text-left ${
                    selected ? "border-gold bg-[#faf7f0]" : "border-border bg-white"
                  }`}
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold font-serif text-2xl text-[#9b7e50]">
                    {staff.id === "any" ? "✦" : staff.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-serif text-2xl text-charcoal">{staff.name}</span>
                    <span className="mt-2 block text-xs text-muted">{staff.role}</span>
                    <span className="mt-2 block text-[9px] uppercase tracking-[0.14em] text-[#9b7e50]">
                      Sample profile
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
          {stepError ? <p role="alert" className="mt-4 text-sm text-red-700">{stepError}</p> : null}
        </section>
      ) : null}

      {step === 2 ? (
        <section aria-labelledby="booking-step-title">
          <StepHeading
            number="03"
            title="Choose a date and time"
            description="Availability is deterministic demonstration data, not a live salon schedule."
          />
          {!today || !calendarMonth ? (
            <p className="border border-border bg-white p-6 text-sm text-muted" role="status">
              Preparing the demonstration calendar…
            </p>
          ) : (
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.95fr)]">
              <BookingCalendar
                month={calendarMonth}
                today={today}
                selectedDate={booking.date}
                onSelect={(date) => updateBooking({ date, time: "" })}
                onMonthChange={updateMonth}
              />
              <div>
                <h3 className="font-serif text-2xl text-charcoal">Available times</h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  {booking.date ? formatSelectedDate(booking.date) : "Select a date to view sample times."}
                </p>
                {booking.date ? (
                  <>
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                      {slots.map((slot) => {
                        const selected = booking.time === slot.time;
                        const available = slot.status === "available";
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={!available}
                            aria-pressed={selected}
                            aria-label={`${slot.time} — ${statusLabels[slot.status]}`}
                            onClick={() => updateBooking({ time: slot.time })}
                            className={`flex min-h-[68px] flex-col items-center justify-center border px-2 text-xs ${
                              selected
                                ? "border-obsidian bg-obsidian text-ivory"
                                : available
                                  ? "border-border bg-white text-charcoal hover:border-gold"
                                  : "cursor-not-allowed border-border/70 bg-[#f0ede7] text-muted/60"
                            }`}
                          >
                            <span>{slot.time}</span>
                            <span className="mt-1 text-[8px] uppercase tracking-[0.12em]">
                              {statusLabels[slot.status]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-3 text-[9px] uppercase tracking-[0.1em] text-muted">
                      {(["available", "booked", "expired", "blocked"] as SlotStatus[]).map((status) => (
                        <span key={status} className="flex items-center gap-2">
                          <span className={`h-3 w-3 border ${status === "available" ? "border-gold bg-white" : "border-border bg-[#e7e3dc]"}`} />
                          {statusLabels[status]}
                        </span>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          )}
          {stepError ? <p role="alert" className="mt-4 text-sm text-red-700">{stepError}</p> : null}
        </section>
      ) : null}

      {step === 3 ? (
        <section aria-labelledby="booking-step-title" className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <StepHeading
              number="04"
              title="Your details"
              description="Share the details the salon would need to follow up on a pending request."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Full name"
                name="fullName"
                value={booking.customer.fullName}
                error={formErrors.fullName}
                autoComplete="name"
                onChange={(value) => updateCustomer("fullName", value)}
              />
              <Field
                label="Email address"
                name="email"
                type="email"
                value={booking.customer.email}
                error={formErrors.email}
                autoComplete="email"
                onChange={(value) => updateCustomer("email", value)}
              />
              <Field
                label="Mobile number"
                name="mobile"
                type="tel"
                value={booking.customer.mobile}
                error={formErrors.mobile}
                autoComplete="tel"
                onChange={(value) => updateCustomer("mobile", value)}
              />
              <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                Additional notes <span className="font-normal normal-case tracking-normal text-muted">(optional)</span>
                <textarea
                  rows={4}
                  value={booking.customer.notes}
                  onChange={(event) => updateCustomer("notes", event.target.value)}
                  className={`${fieldClass} py-3`}
                />
              </label>
            </div>
            {stepError ? <p role="alert" className="mt-4 text-sm text-red-700">{stepError}</p> : null}
          </div>
          <BookingSummary
            services={selectedServices}
            totalDuration={totalDuration}
            totalPrice={totalPrice}
            compact
          />
        </section>
      ) : null}

      {step === 4 ? (
        <section aria-labelledby="booking-step-title">
          <StepHeading
            number="05"
            title="Review your request"
            description="Check the details below. You can return to any step and edit your choices."
          />
          <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-4">
              <ReviewSection title="Services" onEdit={() => setStep(0)}>
                {selectedServices.map((service) => (
                  <div key={service.slug} className="flex justify-between gap-4 py-2 text-sm">
                    <span>{service.name}<span className="ml-2 text-xs text-muted">{service.durationMinutes} min</span></span>
                    <span>${service.indicativePrice}</span>
                  </div>
                ))}
              </ReviewSection>
              <ReviewSection title="Staff preference" onEdit={() => setStep(1)}>
                <p className="text-sm text-charcoal">{selectedStaff.name}</p>
                <p className="mt-1 text-xs text-muted">Sample staff preference — not confirmed availability.</p>
              </ReviewSection>
              <ReviewSection title="Date & time" onEdit={() => setStep(2)}>
                <p className="text-sm text-charcoal">{formatSelectedDate(booking.date)}</p>
                <p className="mt-1 text-xs text-muted">{booking.time} · Demonstration slot only</p>
              </ReviewSection>
              <ReviewSection title="Your details" onEdit={() => setStep(3)}>
                <p className="text-sm text-charcoal">{booking.customer.fullName}</p>
                <p className="mt-1 text-xs text-muted">{booking.customer.email} · {booking.customer.mobile}</p>
                {booking.customer.notes ? <p className="mt-2 text-xs text-muted">Notes: {booking.customer.notes}</p> : null}
              </ReviewSection>
            </div>
            <BookingSummary
              services={selectedServices}
              totalDuration={totalDuration}
              totalPrice={totalPrice}
            />
          </div>
          {stepError ? <p role="alert" className="mt-4 text-sm text-red-700">{stepError}</p> : null}
        </section>
      ) : null}

      {step === 5 ? (
        <section className="mx-auto max-w-3xl border border-gold bg-white px-6 py-10 text-center sm:px-12 sm:py-14">
          <span className="mx-auto flex h-16 w-16 items-center justify-center border border-gold font-serif text-3xl text-[#9b7e50]">✓</span>
          <p className="mt-7 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9b7e50]">
            Pending request · demonstration only
          </p>
          <h1
            id="booking-confirmation-title"
            tabIndex={-1}
            className="mt-4 font-serif text-4xl leading-tight text-charcoal sm:text-6xl"
          >
            Your request summary is ready.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-muted">
            This is a frontend demonstration only. No appointment has been created,
            no time has been reserved and no confirmation email has been sent.
          </p>
          <div className="mx-auto mt-8 max-w-lg border-y border-border py-5 text-left">
            <p className="text-[9px] uppercase tracking-[0.14em] text-muted">Demo reference</p>
            <p className="mt-2 font-serif text-2xl text-charcoal">{requestNumber}</p>
            <p className="mt-4 text-sm text-charcoal">{formatSelectedDate(booking.date)} · {booking.time}</p>
            <p className="mt-2 text-sm text-muted">{selectedServices.map((service) => service.name).join(", ")}</p>
            <p className="mt-2 text-sm text-muted">{totalDuration} min · Indicative total ${totalPrice} AUD</p>
          </div>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <PrimaryLink href="/">Return home</PrimaryLink>
            <Link
              href="/services"
              className="inline-flex min-h-14 items-center justify-center border border-gold px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-charcoal"
            >
              Browse services
            </Link>
            <button
              type="button"
              onClick={() => {
                setBooking(initialBooking);
                setFormErrors({});
                setStepError("");
                setRequestNumber("");
                setServiceCategory("hair");
                setStep(0);
              }}
              className="min-h-14 border-b border-gold px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-charcoal"
            >
              Start another demo
            </button>
          </div>
        </section>
      ) : null}

      {step < 5 ? (
        <div className="mt-10 flex flex-col-reverse justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <Button
            type="button"
            disabled={step === 0}
            onClick={() => {
              setStepError("");
              setStep((current) => Math.max(current - 1, 0));
            }}
            className="border-border bg-transparent text-charcoal hover:bg-[#efebe3]"
          >
            Back
          </Button>
          {step === 4 ? (
            <Button type="button" onClick={submitRequest}>
              Submit pending request
            </Button>
          ) : (
            <Button type="button" onClick={continueStep}>
              Continue
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}

function StepHeading({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <header className="mb-8">
      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">
        Step {number}
      </p>
      <h2 id="booking-step-title" tabIndex={-1} className="mt-3 font-serif text-4xl text-charcoal md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted">{description}</p>
    </header>
  );
}

function BookingSummary({
  services: selectedServices,
  totalDuration,
  totalPrice,
  compact = false,
}: {
  services: readonly Service[];
  totalDuration: number;
  totalPrice: number;
  compact?: boolean;
}) {
  return (
    <aside className={`h-fit border border-border bg-white ${compact ? "p-5 md:p-6" : "p-6 md:p-8"}`}>
      <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#9b7e50]">Your selection</p>
      <h3 className="mt-3 font-serif text-2xl text-charcoal">Booking summary</h3>
      {selectedServices.length ? (
        <ul className="mt-5 divide-y divide-border">
          {selectedServices.map((service) => (
            <li key={service.slug} className="flex justify-between gap-3 py-3 text-xs">
              <span className="leading-5 text-charcoal">{service.name}</span>
              <span className="shrink-0 text-muted">${service.indicativePrice}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 border-y border-border py-5 text-xs leading-6 text-muted">
          Your selected services will appear here.
        </p>
      )}
      <div className="mt-5 space-y-3 border-t border-border pt-5 text-xs">
        <p className="flex justify-between gap-4"><span className="text-muted">Estimated duration</span><strong className="font-medium text-charcoal">{totalDuration} min</strong></p>
        <p className="flex justify-between gap-4"><span className="text-muted">Estimated total</span><strong className="font-serif text-xl text-charcoal">${totalPrice} AUD</strong></p>
      </div>
      <p className="mt-5 text-[9px] leading-5 text-muted">
        Sample estimates only. Final service pricing and timing require salon confirmation.
      </p>
    </aside>
  );
}

function Field({
  label,
  name,
  value,
  error,
  type = "text",
  autoComplete,
  onChange,
}: {
  label: string;
  name: keyof CustomerDetails;
  value: string;
  error?: string;
  type?: string;
  autoComplete: string;
  onChange: (value: string) => void;
}) {
  const fieldClass =
    "mt-2 min-h-12 w-full border border-border bg-white px-4 text-sm text-charcoal";
  const errorId = `${name}-error`;
  return (
    <label className="text-[10px] font-semibold uppercase tracking-[0.14em] text-charcoal">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
        className={`${fieldClass} ${error ? "border-red-700" : ""}`}
      />
      {error ? <span id={errorId} className="mt-2 block text-xs normal-case tracking-normal text-red-700">{error}</span> : null}
    </label>
  );
}

function ReviewSection({
  title,
  onEdit,
  children,
}: {
  title: string;
  onEdit: () => void;
  children: ReactNode;
}) {
  return (
    <section className="border border-border bg-white p-5 md:p-6">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-border pb-3">
        <h3 className="font-serif text-2xl text-charcoal">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#927448] underline decoration-gold underline-offset-4"
        >
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}
