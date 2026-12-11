import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/checkout"),
  },
};

export default function CheckoutLayout({
  children,
}: LayoutProps<"/checkout">) {
  return children;
}
