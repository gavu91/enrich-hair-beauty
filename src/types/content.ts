export type ServiceCategoryId = "hair" | "skin" | "beauty" | "body";

export interface ServiceCategory {
  id: ServiceCategoryId;
  name: string;
  shortName: string;
  slug: string;
  description: string;
  image: string;
  eyebrow: string;
}

export interface Service {
  slug: string;
  name: string;
  categoryId: ServiceCategoryId;
  description: string;
  longDescription: string;
  image: string;
  durationMinutes: number;
  indicativePrice: number;
  benefits: string[];
  whatToExpect: string[];
  featured?: boolean;
}

export interface Offer {
  slug: string;
  name: string;
  description: string;
  includedServices: string[];
  indicativePrice: number;
  validityLabel: string;
  terms: string[];
  featured?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: "Hair" | "Beauty" | "Salon";
  title: string;
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  embedUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  rating: number;
  isSample: true;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "Booking" | "Services" | "Pricing" | "General";
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  isSample: true;
}
