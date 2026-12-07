"use client";

import React from "react";
import { motion } from "framer-motion";

import {
  Building2,
  School,
  Hospital,
  Factory,
  ShoppingBag,
  Hotel,
  ArrowUpRight,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const applications = [
  {
    title: "Commercial Offices",
    desc: "Premium restroom partition solutions for corporate offices and commercial buildings.",
    icon: Building2,
  },
  {
    title: "Schools & Institutions",
    desc: "Durable and hygienic toilet cubicles designed for schools, colleges and educational institutions.",
    icon: School,
  },
  {
    title: "Hospitals & Healthcare",
    desc: "Hygienic, easy-to-maintain restroom solutions for hospitals and healthcare facilities.",
    icon: Hospital,
  },
  {
    title: "Industrial Facilities",
    desc: "Heavy-duty toilet partition systems built for factories and industrial environments.",
    icon: Factory,
  },
  {
    title: "Shopping Malls",
    desc: "Modern and durable restroom cubicles designed for high-traffic public spaces.",
    icon: ShoppingBag,
  },
  {
    title: "Hotels & Hospitality",
    desc: "Elegant restroom partition solutions that complement premium hospitality interiors.",
    icon: Hotel,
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

const ApplicationCard = ({ item, index }) => {
  const Icon = item.icon;

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeUp}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#dfe5ed] bg-white p-4 shadow-sm transition-all duration-300 hover:border-[#f5bd24] md:hover:-translate-y-2 md:hover:shadow-xl sm:p-5"
    >
      {/* Card number */}
      <span
        className="absolute right-4 top-4 sm:right-7 sm:top-7 text-xs font-black tracking-[0.15em] text-gray-300"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      {/* Icon */}
      <div
        className="relative mb-4 sm:mb-7 flex h-12 w-12 sm:h-[76px] sm:w-[76px] shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-[#10243f] text-white transition-all duration-300 group-hover:bg-[#f5bd24] group-hover:text-[#10243f] group-hover:rotate-[-5deg]"
      >
        <Icon size={24} className="sm:hidden" strokeWidth={1.7} />

        <Icon size={34} className="hidden sm:block" strokeWidth={1.7} />

        <span
          className="absolute -bottom-1 -right-1 h-3 w-3 sm:h-4 sm:w-4 rounded-full border-[3px] border-white bg-[#f5bd24] transition-colors group-hover:bg-[#10243f]"
        />
      </div>

      {/* Title */}
      <h3
        className="text-base sm:text-xl font-black leading-5 text-[#10243f]"
      >
        {item.title}
      </h3>

      {/* Description */}
      <p
        className="mt-2 sm:mt-4 mb-4 md:mb-4 flex-1 text-xs sm:text-sm text-gray-600"
      >
        {item.desc}
      </p>

      {/* Bottom accent */}
      <div
        className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-3 md:pt-5"
      >
        <span className="text-[8px] sm:text-[10px] font-extrabold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[#b68b00]">
          Our Applications
        </span>

        <div
          className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-full border border-[#dfe5ed] text-[#10243f] transition-all duration-300 group-hover:border-[#f5bd24] group-hover:bg-[#f5bd24]"
        >
          <ArrowUpRight size={17} />
        </div>
      </div>

      {/* Bottom hover line */}
      <div
        className="absolute bottom-0 left-0 h-1 w-0 bg-[#f5bd24] transition-all duration-500 group-hover:w-full"
      />
    </motion.div>
  );
};

export default function Applications() {
  return (
    <section
      className="relative overflow-hidden bg-[#f3f6fa] py-6 sm:py-12"
      id="applications"
    >
      {/* Background decorations */}
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border-[45px] border-[#e7edf5]"
      />

      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full border-[35px] border-[#e7edf5]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* SECTION HEADER */}
        <div
          className="mb-5 md:mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-3 rounded-full border border-[#10243f]/15 bg-white px-4 py-2"
            >
              <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />

              <span
                className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#10243f]"
              >
                Where Our Solutions Fit
              </span>
            </div>

            <h2
              className="mt-3 md:mt-6 text-3xl font-black text-[#10243f] sm:text-4xl lg:text-[42px]"
            >
              Toilet Cubicle Partition Solutions for Different Applications
            </h2>

            <div
              className="mt-3 md:mt-6 h-1.5 w-24 rounded-full bg-[#f5bd24]"
            />
          </div>

          <p className="max-w-md text-sm text-gray-600 sm:text-base">
            Customized restroom partition solutions for commercial,
            institutional and industrial environments.
          </p>
        </div>

        {/* ================= MOBILE SLIDER ================= */}

        <div className="md:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            slidesPerView={2}
            slidesPerGroup={2}
            spaceBetween={8}
            speed={700}
            grabCursor={true}
            watchOverflow={true}
            rewind={true}
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              640: {
                spaceBetween: 20,
              },
            }}
            className="!pb-8 [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:!h-auto [&_.swiper-slide]:flex [&_.swiper-pagination]:!bottom-0 [&_.swiper-pagination-bullet]:!h-[7px] [&_.swiper-pagination-bullet]:!w-[7px] [&_.swiper-pagination-bullet]:!bg-[#10243f] [&_.swiper-pagination-bullet]:!rounded-full [&_.swiper-pagination-bullet-active]:!w-6 [&_.swiper-pagination-bullet-active]:!bg-[#f5bd24]"
          >
            {applications.map((item, index) => (
              <SwiperSlide key={item.title} className="!h-auto">
                <ApplicationCard item={item} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* ================= DESKTOP GRID ================= */}

        <div className="hidden grid-cols-3 gap-5 md:grid">
          {applications.map((item, index) => (
            <ApplicationCard key={item.title} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
