import type { Metadata } from "next";
import { getCategory, getServicesByCategory } from "@/data/services";
import { ServiceCategoryPage } from "@/components/website/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Skin & Facials",
  description: "Explore sample cleansing, hydrating and rejuvenation facial treatments.",
};

export default function SkinServicesPage() {
  const category = getCategory("skin");
  return (
    <ServiceCategoryPage
      category={category}
      categoryServices={getServicesByCategory("skin")}
    />
  );
}
