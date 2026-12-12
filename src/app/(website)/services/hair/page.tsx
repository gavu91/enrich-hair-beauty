import type { Metadata } from "next";
import { getCategory, getServicesByCategory } from "@/data/services";
import { ServiceCategoryPage } from "@/components/website/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Hair Services",
  description: "Explore sample haircuts, colour, treatments and occasion styling.",
};

export default function HairServicesPage() {
  const category = getCategory("hair");
  return (
    <ServiceCategoryPage
      category={category}
      categoryServices={getServicesByCategory("hair")}
    />
  );
}
