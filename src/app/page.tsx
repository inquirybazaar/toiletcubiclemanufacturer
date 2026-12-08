
"use client";

import dynamic from "next/dynamic";

import SmoothScroll from "@/app/components/smoothScroll";
import HeroSection from "@/app/components/HeroBanner/page";
import Navbar from "@/app/components/Navabar/page";
import StickyContactButtons from "@/components/StickyContactButtons";

// Below-the-fold sections
const AuthorisedPartners = dynamic(
  () => import("@/components/AuthorisedPartners")
);

const OurProjectsSection = dynamic(
  () => import("@/app/components/ourprojects/page"),
  {
    loading: () => <div className="min-h-[500px]" />,
  }
);

const AboutUs = dynamic(
  () => import("@/app/components/Aboutus/page")
);

const Certificates = dynamic(
  () => import("@/components/Certificates")
);

const ServicesSection = dynamic(
  () => import("@/app/components/Service-section/page")
);

const ClientMarquee = dynamic(
  () => import("@/app/components/ClientMarquee/page")
);

const Hero3 = dynamic(
  () => import("@/app/components/hero3/page")
);

const LightWallSectionScroll = dynamic(
  () => import("./components/structure/page")
);

const TextMaskScroll = dynamic(
  () => import("@/components/TextMaskScroll")
);

const SplitVantage = dynamic(
  () => import("@/app/components/split_vanatge/page")
);

const CertificatesMarquee = dynamic(
  () => import("@/app/components/CertificatesMarquee/page")
);

const Network = dynamic(
  () => import("@/components/Network")
);

const Testimonials = dynamic(
  () => import("@/app/components/Testimonials/page")
);

const WashroomCubiclesFAQ = dynamic(
  () => import("@/app/components/Faq/page")
);

const ContactSection = dynamic(
  () => import("@/app/components/contactUs/page")
);

const BuyNowBanner = dynamic(
  () => import("@/app/components/BuyNowBanner/page")
);

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-[#0f0f11] text-white">

        {/* ABOVE THE FOLD */}
        <HeroSection />

        {/* BELOW THE FOLD */}
        <AuthorisedPartners />

        <OurProjectsSection />

        <AboutUs />

        <Certificates />

        <ServicesSection />

        <ClientMarquee />

        <Hero3 />

        <LightWallSectionScroll />

        <TextMaskScroll />

        <SplitVantage />

        <CertificatesMarquee />

        <Network />

        <Testimonials />

        <WashroomCubiclesFAQ />

        <ContactSection />

        <BuyNowBanner />

        <StickyContactButtons />

      </main>
    </SmoothScroll>
  );
}
