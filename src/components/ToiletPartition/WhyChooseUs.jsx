"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  BadgeCheck,
  Ruler,
  ClipboardCheck,
  Building2,
  Wrench,
  Layers3,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const reasons = [
  {
    title: "Quality Materials",
    desc: "Quality partition materials and suitable hardware for different restroom applications.",
    icon: BadgeCheck,
  },
  {
    title: "Customized Solutions",
    desc: "Solutions planned according to project dimensions, design preferences and technical specifications.",
    icon: Ruler,
  },
  {
    title: "Project-Based Support",
    desc: "Coordination with architects, contractors, builders and commercial clients.",
    icon: ClipboardCheck,
  },
  {
    title: "Multiple Applications",
    desc: "Suitable solutions for offices, malls, hotels, hospitals, schools and industrial establishments.",
    icon: Building2,
  },
  {
    title: "Installation Support",
    desc: "Installation support according to the project scope and location.",
    icon: Wrench,
  },
  {
    title: "Bulk Requirements",
    desc: "Solutions for commercial and institutional projects requiring multiple toilet cubicles.",
    icon: Layers3,
  },
];

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};

// Reusable Reason Card
const ReasonCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
      }}
      className="flex h-full w-full flex-col rounded-xl border border-gray-200 bg-white p-3 sm:p-5 transition-all duration-300 md:hover:-translate-y-1 md:hover:shadow-lg"
    >
      {/* Icon */}
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#10243f] text-[#f5bd24]">
        <Icon size={23} />
      </div>

      {/* Title */}
      <h3 className="mt-3 sm:mt-5 text-base sm:text-lg font-extrabold text-[#10243f]">
        {item.title}
      </h3>

      {/* Description */}
      <p className="mt-2 sm:mt-3 text-xs sm:text-sm  sm:leading-6 text-gray-500">
        {item.desc}
      </p>
    </motion.div>
  );
};

export default function WhyChooseUs() {
  return (
    <section className="overflow-hidden bg-[#f4f6f8] py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* SECTION HEADER */}
        <div className="mx-auto max-w-3xl text-center">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b68b00]">
            The Megha Systems Advantage
          </span>

          <h2 className="mt-4 text-3xl font-black text-[#10243f] sm:text-4xl">
            Why Choose Megha Systems for Toilet Cubicle Partitions?
          </h2>

          <p className="mt-5 text-sm text-gray-600">
            Choosing the right toilet cubicle partition supplier is important
            for the quality, appearance and long-term performance of your
            washroom.
          </p>

        </div>

        {/* ================= MOBILE SWIPER ================= */}

        <div className="mt-6 md:hidden">

          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={2}
            slidesPerGroup={2}
            spaceBetween={12}
            speed={700}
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
              640: {
                spaceBetween: 20,
              },
            }}
            className="!pb-9 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide]:flex [&_.swiper-pagination]:!bottom-0 [&_.swiper-pagination-bullet]:!bg-[#10243f] [&_.swiper-pagination-bullet]:!opacity-20 [&_.swiper-pagination-bullet]:!w-2 [&_.swiper-pagination-bullet]:!h-2 [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet]:transition-all [&_.swiper-pagination-bullet]:duration-300 [&_.swiper-pagination-bullet-active]:!w-6 [&_.swiper-pagination-bullet-active]:!bg-[#f5bd24] [&_.swiper-pagination-bullet-active]:!opacity-100"
          >
            {reasons.map((item, index) => (
              <SwiperSlide key={item.title}>
                <ReasonCard
                  item={item}
                  index={index}
                />
              </SwiperSlide>
            ))}
          </Swiper>

        </div>

        {/* ================= DESKTOP GRID ================= */}

        <div className="mt-8 hidden grid-cols-2 gap-3 sm:mt-12 sm:gap-5 md:grid lg:grid-cols-3">

          {reasons.map((item, index) => (
            <ReasonCard
              key={item.title}
              item={item}
              index={index}
            />
          ))}

        </div>

      </div>
    </section>
  );
}