import type { Metadata } from "next";
import { getCategory, getServicesByCategory } from "@/data/services";
import { ServiceCategoryPage } from "@/components/website/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Body & Wellness",
  description: "Explore sample massage, body care and wellness treatments.",
};

export default function BodyServicesPage() {
  const category = getCategory("body");
  return (
    <ServiceCategoryPage
      category={category}
      categoryServices={getServicesByCategory("body")}
    />
  );
}
