import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/shipping-policy"),
  },
};

export default function ShippingPolicyLayout({
  children,
}: LayoutProps<"/shipping-policy">) {
  return children;
}
