import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/refund-and-return-policy"),
  },
};

export default function RefundAndReturnPolicyLayout({
  children,
}: LayoutProps<"/refund-and-return-policy">) {
  return children;
}
