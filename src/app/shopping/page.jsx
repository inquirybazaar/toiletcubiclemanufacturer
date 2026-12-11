import React from "react";
import Shopping from "./Shopping";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: canonicalUrl("/shopping") },
};

export default function page() {
  return <Shopping />;
}
