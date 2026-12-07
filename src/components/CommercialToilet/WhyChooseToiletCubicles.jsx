"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
  Building2,
  ArrowUpRight,
  ClipboardCheck,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reasons = [
    {
    icon: Building2,
    title: "Experience Across Industries",
    text: "Our project experience includes manufacturing facilities, corporate offices and commercial establishments.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    text: "We offer quality HPL panels and suitable hardware for commercial restroom applications.",
  },
  {
    icon: SlidersHorizontal,
    title: "Customized Solutions",
    text: "Cubicle sizes, layouts and configurations can be planned according to individual project requirements.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    text: "Our team focuses on proper alignment, fitting and finishing for a well-organized commercial restroom.",
  },

  {
    icon: ClipboardCheck,
    title: "Project-Based Support",
    text: "We work with clients to understand project specifications, quantities and installation requirements.",
  },
];

// ================= REUSABLE FEATURE CARD =================

const ReasonCard = ({ reason, index, isMobile = false }) => {
  const Icon = reason.icon;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isMobile ? 0 : 35,
        y: isMobile ? 15 : 0,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
      }}
      viewport={{
        once: true,
        margin: isMobile ? "0px" : "-60px",
      }}
      transition={{
        duration: 0.6,
        delay: isMobile ? 0 : index * 0.1,
      }}
      className="group relative h-full w-full"
    >
      {/* Timeline Dot - Desktop Only */}
      {!isMobile && (
        <div className="absolute left-[17px] top-8 z-10 hidden h-7 w-7 items-center justify-center rounded-full border-4 border-[#f4f6f8] bg-[#f5bd24] sm:flex" />
      )}

      {/* Feature Card */}
      <div
        className={`relative h-full overflow-hidden rounded-[28px] border border-[#0d2461]/10 bg-white p-4 shadow-sm transition-all duration-500 hover:border-[#0d2461]/20 md:hover:-translate-y-1 md:hover:shadow-xl ${
          isMobile ? "" : "sm:ml-16 sm:p-7"
        }`}
      >
        <div className="flex items-start gap-3 sm:gap-5">
          {/* Icon */}
          <div className=" mt-7 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0d2461]/5 text-[#0d2461] transition-all duration-500 group-hover:bg-[#0d2461] group-hover:text-white sm:h-14 sm:w-14">
            <Icon
              className="h-5 w-5 sm:h-6 sm:w-6"
              strokeWidth={1.7}
            />
          </div>

          {/* Text */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2 sm:gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5bd24]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h3 className="mt-0 text-base font-bold text-[#0d2461] sm:text-xl md:mt-1">
                  {reason.title}
                </h3>
              </div>

              {/* Arrow */}
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0d2461]/10 text-[#0d2461] transition-all duration-300 group-hover:rotate-45 group-hover:bg-[#0d2461] group-hover:text-white sm:h-9 sm:w-9">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>

            {/* Description */}
            <p className="mt-2 text-sm leading-5 text-gray-600 sm:text-base md:mt-3">
              {reason.text}
            </p>
          </div>
        </div>

        {/* Bottom Hover Line */}
        <div className="absolute bottom-0 left-8 h-[2px] w-0 bg-[#f5bd24] transition-all duration-500 group-hover:w-[calc(100%-64px)]" />
      </div>
    </motion.div>
  );
};

// ================= MAIN COMPONENT =================

export default function WhyChooseToiletCubiclesC({
  city = "Delhi",
}) {
  return (
    <section className="relative overflow-hidden bg-[#f4f6f8] py-6 md:py-16">
      {/* Decorative Shapes */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#0d2461]/5 blur-[100px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#f5bd24]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:gap-20 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ================= LEFT SIDE ================= */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:sticky lg:top-24 lg:self-start"
          >
            {/* Label */}
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#0d2461]">
                Why Megha Systems
              </span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0d2461] sm:text-4xl md:mt-6 lg:text-[48px]">
              Why Choose Megha Systems for Commercial Toilet Cubicles in{" "}
              <span className="text-[#f5bd24]">{city}?</span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-md text-sm leading-6 text-gray-600 sm:text-lg md:mt-7">
              Choosing the right commercial toilet cubicle manufacturer is
              important for the long-term performance of commercial washrooms.
              Megha Systems focuses on delivering quality materials, practical
              designs and dependable project execution for commercial restroom
              requirements in {city}.
            </p>

            {/* Large Number */}
            <div className="mt-10 hidden border-t border-[#0d2461]/10 pt-6 md:block">
              <span className="block text-6xl font-black tracking-[-0.05em] text-[#0d2461]/10 sm:text-7xl">
                {String(reasons.length).padStart(2, "0")}
              </span>

              <p className="mt-[-12px] text-sm font-semibold text-[#0d2461]">
                Reasons to choose Megha Systems
              </p>
            </div>
          </motion.div>

          {/* ================= RIGHT SIDE ================= */}

          <div className="relative min-w-0">
            {/* ================= MOBILE SLIDER ================= */}

            <div className="md:hidden">
              <Swiper
                modules={[Pagination, Autoplay]}
                slidesPerView={1.1}
                slidesPerGroup={1}
                spaceBetween={12}
                speed={650}
                grabCursor={true}
                rewind={true}
                watchOverflow={true}
                pagination={{
                  clickable: true,
                }}
                autoplay={{
                  delay: 3500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                breakpoints={{
                  480: {
                    slidesPerView: 1.4,
                    spaceBetween: 15,
                  },
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 16,
                  },
                }}
                className="!pb-9 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide]:flex [&_.swiper-pagination]:!bottom-0 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:!bg-[#0d2461] [&_.swiper-pagination-bullet]:!opacity-20 [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:!w-6 [&_.swiper-pagination-bullet-active]:!bg-[#f5bd24] [&_.swiper-pagination-bullet-active]:!opacity-100"
              >
                {reasons.map((reason, index) => (
                  <SwiperSlide key={reason.title}>
                    <ReasonCard
                      reason={reason}
                      index={index}
                      isMobile={true}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* ================= DESKTOP TIMELINE ================= */}

            <div className="relative hidden md:block">
              {/* Connecting Line */}
              <div className="absolute bottom-8 left-[31px] top-8 w-px bg-[#0d2461]/10" />

              <div className="space-y-5">
                {reasons.map((reason, index) => (
                  <ReasonCard
                    key={reason.title}
                    reason={reason}
                    index={index}
                  />
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}