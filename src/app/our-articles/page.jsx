import React from "react";
import Articles from "./Articles";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: canonicalUrl("/our-articles") },
  title: "Toilet Cubicle & Washroom Design Articles | Megha Systems",
  description:
    "Explore expert insights on toilet cubicles, washroom partitions, compact laminate, commercial washrooms, design, materials, and maintenance.",
};

export default function page() {
  return (
    <>
      <Articles />
    </>
  );
}
