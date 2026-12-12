import type {
  Service,
  ServiceCategory,
  ServiceCategoryId,
} from "@/types/content";

export const serviceCategories: readonly ServiceCategory[] = [
  {
    id: "hair",
    name: "Hair Services",
    shortName: "Hair",
    slug: "hair",
    eyebrow: "Your hair, your signature.",
    description:
      "From beautifully tailored cuts to personalised colour and nourishing treatments, discover hair services designed around your style and individuality.",
    image: "/images/services/hair-styling.webp",
  },
  {
    id: "skin",
    name: "Skin & Facials",
    shortName: "Skin",
    slug: "skin",
    eyebrow: "Give your skin a little love.",
    description:
      "Discover facial treatments focused on cleansing, hydration and skin renewal, leaving your complexion feeling refreshed and beautifully cared for.",
    image: "/images/services/hair-treatment.webp",
  },
  {
    id: "beauty",
    name: "Beauty & Grooming",
    shortName: "Beauty",
    slug: "beauty",
    eyebrow: "The beauty is in the details.",
    description:
      "From beautifully defined brows to professional makeup and grooming, enjoy the finishing touches that bring your look together.",
    image: "/images/services/beauty-services.webp",
  },
  {
    id: "body",
    name: "Body & Wellness",
    shortName: "Wellness",
    slug: "body",
    eyebrow: "Make time for yourself.",
    description:
      "Step away from the everyday with restorative body and wellness experiences, thoughtfully designed to help you slow down, unwind and feel completely renewed.",
    image: "/images/services/hair-treatment.webp",
  },
] as const;

export const services: readonly Service[] = [
  {
    slug: "haircut-and-styling",
    name: "Haircut & Styling",
    categoryId: "hair",
    description: "A considered cut and finish shaped around your hair and routine.",
    longDescription:
      "Begin with a thoughtful consultation, followed by a precision cut and a finish that feels polished yet wearable. We consider your hair texture, lifestyle and desired shape.",
    image: "/images/services/hair-styling.webp",
    durationMinutes: 60,
    indicativePrice: 85,
    benefits: ["Personalised shape", "Styling advice", "A considered finish"],
    whatToExpect: ["A consultation before the service", "Cutting and finishing", "Simple styling guidance"],
    featured: true,
  },
  {
    slug: "hair-colour",
    name: "Hair Colour",
    categoryId: "hair",
    description: "Dimensional colour tailored to complement your natural tones.",
    longDescription:
      "A personalised colour appointment with attention to tone, placement and long-term wear. The final result is planned in consultation for a considered and natural-looking finish.",
    image: "/images/services/hair-colour.webp",
    durationMinutes: 150,
    indicativePrice: 145,
    benefits: ["Colour consultation", "Dimension and balance", "Finish and styling"],
    whatToExpect: ["Tone and placement discussion", "Application and processing", "Rinse and styled finish"],
  },
  {
    slug: "hair-treatments",
    name: "Hair Treatments",
    categoryId: "hair",
    description: "Targeted care for softness, shine and improved manageability.",
    longDescription:
      "A tailored treatment experience that focuses on the visible condition and feel of your hair, with a finish designed to leave it smooth and refreshed.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 45,
    indicativePrice: 65,
    benefits: ["Targeted care", "Softness and shine", "Improved manageability"],
    whatToExpect: ["Hair condition review", "Application of a suitable treatment", "Rinse and finishing"],
  },
  {
    slug: "hair-wash-and-blow-dry",
    name: "Hair Wash & Blow Dry",
    categoryId: "hair",
    description: "A relaxing cleanse and polished blow dry for an effortless finish.",
    longDescription:
      "Settle in for a nourishing wash and a smooth, volume-led or sleek blow dry, finished to suit your plans and personal style.",
    image: "/images/services/hair-styling.webp",
    durationMinutes: 45,
    indicativePrice: 55,
    benefits: ["Freshly cleansed hair", "Polished finish", "Effortless styling"],
    whatToExpect: ["A relaxing hair wash", "Blow drying and styling", "A final finish check"],
  },
  {
    slug: "special-occasion-hair",
    name: "Special Occasion Styling",
    categoryId: "hair",
    description: "Elegant occasion styling created to feel secure and personally yours.",
    longDescription:
      "A bespoke styling appointment for celebrations and special moments, planned around your hair, outfit and preferred level of polish.",
    image: "/images/services/hair-styling.webp",
    durationMinutes: 75,
    indicativePrice: 95,
    benefits: ["Tailored occasion styling", "Secure, considered finish", "Personal consultation"],
    whatToExpect: ["Style consultation", "Preparation and shaping", "Final styling and finishing"],
  },
  {
    slug: "signature-facial",
    name: "Signature Facial",
    categoryId: "skin",
    description: "A personalised facial focused on your skin's immediate needs.",
    longDescription:
      "A calm and customised facial experience combining skin review, cleansing, replenishment and a relaxing finish selected for your individual needs.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 75,
    indicativePrice: 110,
    benefits: ["Personalised skincare", "Refreshed appearance", "A calming experience"],
    whatToExpect: ["Skin consultation", "Cleanse and tailored care", "Finish and aftercare guidance"],
    featured: true,
  },
  {
    slug: "deep-cleansing-facial",
    name: "Deep Cleansing Facial",
    categoryId: "skin",
    description: "A thorough facial focused on clarity and fresh-looking skin.",
    longDescription:
      "A detailed cleansing experience designed to refresh tired or congested-looking skin while maintaining comfort throughout the appointment.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 60,
    indicativePrice: 95,
    benefits: ["A thoroughly cleansed finish", "Clearer-looking complexion", "Comfortable care"],
    whatToExpect: ["Skin assessment", "Deep cleansing steps", "Soothing finishing products"],
  },
  {
    slug: "hydrating-facial",
    name: "Hydrating Facial",
    categoryId: "skin",
    description: "Moisture-focused care for a softer, refreshed complexion.",
    longDescription:
      "A replenishing facial with a gentle, hydration-led approach for skin that feels tight, dry or in need of calm.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 60,
    indicativePrice: 100,
    benefits: ["Hydration-led care", "Comfortable finish", "Smoother-looking skin"],
    whatToExpect: ["Skin needs consultation", "Hydrating skincare steps", "Moisture-rich finish"],
  },
  {
    slug: "skin-rejuvenation-treatment",
    name: "Skin Rejuvenation Treatment",
    categoryId: "skin",
    description: "A restorative facial experience for renewed-looking skin.",
    longDescription:
      "A multi-step skin treatment selected to refresh the appearance and texture of the complexion with a calm, supportive approach.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 90,
    indicativePrice: 135,
    benefits: ["Renewed-looking skin", "Enhanced radiance", "A relaxing treatment"],
    whatToExpect: ["Detailed skin discussion", "Selected rejuvenation steps", "At-home care guidance"],
  },
  {
    slug: "eyebrow-styling",
    name: "Eyebrow Styling",
    categoryId: "beauty",
    description: "Precise shaping and finishing for balanced brows.",
    longDescription:
      "A personalised brow shaping appointment focused on balance, natural growth and the frame of your features.",
    image: "/images/services/beauty-services.webp",
    durationMinutes: 30,
    indicativePrice: 35,
    benefits: ["Considered shaping", "Balanced finish", "Personalised brow guidance"],
    whatToExpect: ["Shape consultation", "Careful brow styling", "Final finish"],
  },
  {
    slug: "eyelash-services",
    name: "Eyelash Services",
    categoryId: "beauty",
    description: "Lash treatments selected to define and enhance.",
    longDescription:
      "A considered eyelash appointment designed around your preferences, comfort and desired level of definition.",
    image: "/images/services/beauty-services.webp",
    durationMinutes: 60,
    indicativePrice: 75,
    benefits: ["Defined look", "Comfortable appointment", "Personalised finish"],
    whatToExpect: ["Service consultation", "Careful application", "Aftercare guidance"],
  },
  {
    slug: "waxing",
    name: "Waxing",
    categoryId: "beauty",
    description: "Careful, efficient hair removal with a comfort-led approach.",
    longDescription:
      "A discreet waxing service that prioritises preparation, efficient treatment and a calm, considered finish.",
    image: "/images/services/beauty-services.webp",
    durationMinutes: 30,
    indicativePrice: 40,
    benefits: ["Precise treatment", "Comfort-led approach", "Smooth finish"],
    whatToExpect: ["Brief consultation", "Waxing and preparation", "Post-treatment care"],
  },
  {
    slug: "threading",
    name: "Threading",
    categoryId: "beauty",
    description: "Detailed facial threading for clean, natural definition.",
    longDescription:
      "Fine, precise threading for carefully shaped facial areas, with attention to comfort and natural facial balance.",
    image: "/images/services/beauty-services.webp",
    durationMinutes: 20,
    indicativePrice: 25,
    benefits: ["Precise shaping", "Natural definition", "A quick appointment"],
    whatToExpect: ["Shape discussion", "Careful threading", "Finishing advice"],
  },
  {
    slug: "makeup-services",
    name: "Makeup Services",
    categoryId: "beauty",
    description: "Polished makeup tailored to the occasion and your preferences.",
    longDescription:
      "An individual makeup appointment created around your features, event and preferred finish, from softly refined to confidently defined.",
    image: "/images/services/beauty-services.webp",
    durationMinutes: 75,
    indicativePrice: 95,
    benefits: ["Personalised makeup", "Occasion-ready finish", "Comfortable wear"],
    whatToExpect: ["Look consultation", "Skin preparation and makeup", "Final detail check"],
  },
  {
    slug: "relaxation-massage",
    name: "Relaxation Massage",
    categoryId: "body",
    description: "A slow, restorative massage for everyday calm.",
    longDescription:
      "An unhurried massage experience using a comfortable pace and gentle pressure to encourage relaxation and a quieter mind.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 60,
    indicativePrice: 105,
    benefits: ["A calming pace", "Restorative experience", "Personal pressure preference"],
    whatToExpect: ["Comfort and preference discussion", "Restorative massage", "Time to settle after the appointment"],
  },
  {
    slug: "head-massage",
    name: "Head Massage",
    categoryId: "body",
    description: "A soothing treatment focused on the head, scalp and upper shoulders.",
    longDescription:
      "A focused massage experience designed to create a pause from the pace of the day and leave you feeling comfortably restored.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 30,
    indicativePrice: 55,
    benefits: ["Soothing focus", "Comfortable pressure", "A short restorative break"],
    whatToExpect: ["Preference discussion", "Head and upper-body massage", "A calm finishing moment"],
  },
  {
    slug: "body-care-treatments",
    name: "Body Care Treatments",
    categoryId: "body",
    description: "Nourishing body care selected to refresh and replenish.",
    longDescription:
      "A replenishing body treatment planned around comfort, skin needs and the pace you prefer.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 60,
    indicativePrice: 115,
    benefits: ["Nourishing care", "Refreshed feeling", "A calming treatment"],
    whatToExpect: ["Skin and comfort review", "Selected body care steps", "Rest and aftercare guidance"],
  },
  {
    slug: "selected-wellness-services",
    name: "Selected Wellness Services",
    categoryId: "body",
    description: "A tailored wellness appointment to suit your current needs.",
    longDescription:
      "A flexible wellness consultation where suitable restorative services are discussed and selected around your comfort and goals.",
    image: "/images/services/hair-treatment.webp",
    durationMinutes: 45,
    indicativePrice: 75,
    benefits: ["Flexible approach", "Comfort-led discussion", "Personalised selection"],
    whatToExpect: ["An introductory discussion", "Selection of suitable care", "A restorative finish"],
  },
] as const;

export function getCategory(categoryId: ServiceCategoryId): ServiceCategory {
  return serviceCategories.find((category) => category.id === categoryId)!;
}

export function getServicesByCategory(
  categoryId: ServiceCategoryId,
): readonly Service[] {
  return services.filter((service) => service.categoryId === categoryId);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(
  service: Service,
  limit = 3,
): readonly Service[] {
  return services
    .filter(
      (candidate) =>
        candidate.categoryId === service.categoryId &&
        candidate.slug !== service.slug,
    )
    .slice(0, limit);
}
