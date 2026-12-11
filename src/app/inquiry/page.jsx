import React from "react";
import Inquiry from "./Inquiry";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: canonicalUrl("/inquiry") },
};

export default function page() {
  return (
    <>
      <Inquiry />
    </>
  );
}
