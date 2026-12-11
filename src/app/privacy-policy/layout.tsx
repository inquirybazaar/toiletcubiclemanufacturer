import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl("/privacy-policy"),
  },
};

export default function PrivacyPolicyLayout({
  children,
}: LayoutProps<"/privacy-policy">) {
  return children;
}
