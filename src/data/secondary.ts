import type {
  FAQ,
  GalleryItem,
  Offer,
  StaffMember,
  Testimonial,
  VideoItem,
} from "@/types/content";

export const galleryItems: readonly GalleryItem[] = [
  {
    id: "gallery-01",
    src: "/images/gallery/gallery-01.webp",
    alt: "Editorial hair styling featured in the Enrich Hair & Beauty gallery",
    category: "Hair",
    title: "Hair styling",
  },
  {
    id: "gallery-02",
    src: "/images/gallery/gallery-02.webp",
    alt: "Beauty look featured in the Enrich Hair & Beauty gallery",
    category: "Beauty",
    title: "Beauty detail",
  },
  {
    id: "gallery-03",
    src: "/images/gallery/gallery-03.webp",
    alt: "Salon hair and beauty inspiration",
    category: "Hair",
    title: "Finished look",
  },
  {
    id: "gallery-04",
    src: "/images/gallery/gallery-04.webp",
    alt: "Premium salon atmosphere and beauty styling",
    category: "Salon",
    title: "Enrich atmosphere",
  },
] as const;

export const offers: readonly Offer[] = [
  {
    slug: "renew-and-refresh",
    name: "Renew & Refresh",
    description:
      "A self-care pairing for hair and skin, designed as a calm, complete appointment.",
    includedServices: ["Signature Facial", "Hair Wash & Blow Dry"],
    indicativePrice: 155,
    validityLabel: "Validity pending confirmation",
    terms: ["Sample package subject to business approval", "Advanced booking recommended"],
    featured: true,
  },
  {
    slug: "signature-polish",
    name: "Signature Polish",
    description:
      "A polished beauty package for brows, lashes and finishing makeup.",
    includedServices: ["Eyebrow Styling", "Eyelash Services", "Makeup Services"],
    indicativePrice: 180,
    validityLabel: "Validity pending confirmation",
    terms: ["Sample package subject to business approval", "Final timing confirmed at booking"],
  },
  {
    slug: "quiet-restoration",
    name: "Quiet Restoration",
    description:
      "A restorative pairing focused on relaxation and replenishment.",
    includedServices: ["Relaxation Massage", "Head Massage"],
    indicativePrice: 145,
    validityLabel: "Validity pending confirmation",
    terms: ["Sample package subject to business approval", "Please advise of any preferences"],
  },
] as const;

export const testimonials: readonly Testimonial[] = [
  {
    id: "sample-1",
    name: "Emma Wilson",
    quote:
      "Such a lovely experience from start to finish. The team was welcoming, professional and did an absolutely beautiful job. I'll definitely be back!",
    rating: 5,
    isSample: true,
  },
  {
    id: "sample-2",
    name: "Olivia Bennett",
    quote:
      "Really happy with my experience! The service was wonderful, the attention to detail was amazing and I left feeling fantastic.",
    rating: 5,
    isSample: true,
  },
  {
    id: "sample-3",
    name: "Sophie Taylor",
    quote:
      "Fantastic service and such a relaxing atmosphere. Everything was explained so well and the final result was exactly what I wanted.",
    rating: 5,
    isSample: true,
  },
] as const;

export const videos: readonly VideoItem[] = [
  {
    id: "salon-atmosphere",
    title: "Salon atmosphere",
    description:
      "A future showcase of the Enrich environment and customer experience.",
  },
  {
    id: "styling-details",
    title: "Styling details",
    description:
      "A future feature focused on finishes, preparation and hair styling.",
  },
  {
    id: "beauty-moments",
    title: "Beauty moments",
    description:
      "A future collection of beauty and grooming treatment highlights.",
  },
] as const satisfies readonly VideoItem[];

export const faqs: readonly FAQ[] = [
  {
    id: "booking-process",
    question: "How does the appointment booking demonstration work?",
    answer:
      "The current appointment experience is a frontend demonstration. It allows you to select services, a preferred staff option, a date and time, and review a pending request. It does not create a live salon booking.",
    category: "Booking",
  },
  {
    id: "availability",
    question: "Are the displayed appointment times live?",
    answer:
      "No. Calendar availability is deterministic demonstration data only and will require backend integration before it can reflect real salon availability.",
    category: "Booking",
  },
  {
    id: "prices",
    question: "Are the listed prices final?",
    answer:
      "No. The prices shown throughout this website are realistic sample prices in Australian dollars and remain subject to client and salon confirmation.",
    category: "Pricing",
  },
  {
    id: "consultation",
    question: "Will I receive a consultation?",
    answer:
      "The proposed service experience includes consultation and discussion where relevant, but exact consultation procedures must be confirmed by the salon.",
    category: "Services",
  },
  {
    id: "changes",
    question: "Can I change or cancel a booking?",
    answer:
      "The final appointment change and cancellation process has not been configured. This information will be replaced with an approved salon policy before launch.",
    category: "Booking",
  },
  {
    id: "contact",
    question: "How can I make an enquiry?",
    answer:
      "You can complete the contact form as a demonstration. At this stage, the form does not send email or transmit information to a backend.",
    category: "General",
  },
] as const;

export const staffMembers: readonly StaffMember[] = [
  { id: "any", name: "Any Available Staff", role: "Sample availability preference", isSample: true },
  { id: "sample-1", name: "Sample Stylist", role: "Hair — sample profile", isSample: true },
  { id: "sample-2", name: "Sample Beauty Therapist", role: "Skin and beauty — sample profile", isSample: true },
  { id: "sample-3", name: "Sample Wellness Practitioner", role: "Body and wellness — sample profile", isSample: true },
] as const;
