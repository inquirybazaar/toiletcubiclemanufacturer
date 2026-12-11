import React from "react";
import AllProductsPage from "./AllProducts";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: canonicalUrl("/products") },
  title: "Toilet Cubicles & Washroom Partitions | Megha Systems",
  description:
    "Explore Megha Systems' range of toilet cubicles and washroom partitions, including luxury, kids, wall-hung, modular, and customized solutions.",
};

export default function page() {
  return <AllProductsPage />;
}
