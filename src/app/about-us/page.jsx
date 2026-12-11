import React from "react";
import About from "./About";
import Navbar from "@/app/components/Navabar/page";
import FooterSection from "@/app/components/Footer/page";
import { canonicalUrl } from "@/lib/seo";

export const metadata = {
  alternates: { canonical: canonicalUrl("/about-us") },
  title: "About Megha Systems | Toilet Cubicle in India",
  description:
    "Learn about Megha Systems, a trusted toilet cubicle manufacturer offering premium washroom partitions, customized solutions, and professional installation across India.",
};

export default function page() {
  return (
    <>
      <About />
    </>
  );
}
