import type { Metadata } from "next";
import { getCategory, getServicesByCategory } from "@/data/services";
import { ServiceCategoryPage } from "@/components/website/ServiceCategoryPage";

export const metadata: Metadata = {
  title: "Beauty & Grooming",
  description: "Explore sample brow, lash, waxing, threading and makeup services.",
};

export default function BeautyServicesPage() {
  const category = getCategory("beauty");
  return (
    <ServiceCategoryPage
      category={category}
      categoryServices={getServicesByCategory("beauty")}
    />
  );
}
