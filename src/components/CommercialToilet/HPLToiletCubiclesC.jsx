
"use client";

import React from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Check,
  Droplets,
  ShieldCheck,
  Sparkles,
  Layers3,
  Wrench,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    title: "Moisture Resistance",
    description:
      "Suitable for washroom environments exposed to regular moisture.",
    icon: Droplets,
  },
  {
    title: "Built for Durability",
    description:
      "Designed to withstand everyday usage in demanding commercial spaces.",
    icon: ShieldCheck,
  },
  {
    title: "Easy Maintenance",
    description:
      "Smooth panel surfaces support convenient cleaning and maintenance.",
    icon: Sparkles,
  },
  {
    title: "Modern Appearance",
    description:
      "Available in different colours and finishes for contemporary interiors.",
    icon: Layers3,
  },
  {
    title: "Customised Solutions",
    description:
      "Panel dimensions and configurations can be planned around project layouts.",
    icon: Wrench,
  },
  {
    title: "Commercial Applications",
    description:
      "A practical solution for high-traffic commercial and institutional washrooms.",
    icon: Building2,
  },
];

const applications = [
  "Corporate Offices",
  "Schools & Colleges",
  "Hospitals",
  "Hotels",
  "Shopping Complexes",
  "Commercial Buildings",
];

export default function HPLToiletCubicles({ city = "Delhi" }) {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-10 lg:py-15">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] 
      rounded-full bg-[#0d2461]/[0.035] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">


        {/* Main content */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">

        

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#d5a000]">
              About HPL Cubicles
            </span>

            <h3 className="mt-3 text-2xl font-extrabold leading-tight text-[#0d2461] sm:text-3xl">
              A Practical Choice for Modern Commercial Washrooms
            </h3>

            <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
              HPL (High Pressure Laminate) toilet cubicles are a
              practical choice for commercial washrooms that
              experience frequent usage.
            </p>

            <p className="mt-3 text-sm leading-8 text-gray-600 sm:text-base">
              These compact laminate panels offer a combination
              of durability, moisture resistance and contemporary
              appearance, making them suitable for demanding
              commercial environments.
            </p>

          

            {/* Benefits grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 py-3">
              {benefits.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.07,
                    }}
                    className="group flex gap-3 border-b border-gray-200 pb-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0d2461]/[0.06] text-[#0d2461] transition-colors duration-300 group-hover:bg-[#f5bd24]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-[#0d2461]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-xs leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

            {/* LEFT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative min-h-[390px] overflow-hidden rounded-2xl bg-[#0d2461] sm:min-h-[520px]">

              <Image
                src="/pd doors images.jpg"
                alt={`HPL Commercial Toilet Cubicles in ${city}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07152f]/90 via-[#07152f]/10 to-transparent" />

              {/* Top material label */}
              <div className="absolute left-5 top-5 rounded-lg bg-white px-5 py-3 shadow-xl sm:left-7 sm:top-7">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Panel Material
                </p>
                <p className="mt-1 text-2xl font-black tracking-wide text-[#0d2461]">
                  HPL
                </p>
              </div>

              {/* Bottom image content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Commercial Washroom Solutions
                  </span>
                </div>

                <h3 className="max-w-md text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Designed for Demanding Washroom Environments
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
                  Functional, contemporary and practical cubicle
                  solutions for everyday commercial requirements.
                </p>
              </div>
            </div>

            {/* Small decorative line */}
            <div className="absolute -bottom-3 -right-3 -z-10 h-32 w-32 rounded-br-3xl border-b-4 border-r-4 border-[#f5bd24]" />
          </motion.div>
        </div>

        {/* Applications section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 overflow-hidden rounded-2xl bg-[#0d2461] sm:mt-20"
        >
          <div className="grid gap-8 p-7 sm:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:p-12">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5bd24]">
                Where They Fit Best
              </span>

              <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                Ideal Applications
              </h3>

              <p className="mt-4 text-sm leading-7 text-white/70">
                HPL toilet cubicles are suitable for a wide range
                of commercial and institutional spaces where
                durability, convenient maintenance and functional
                design matter.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {applications.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/[0.06] px-4 py-4 transition-colors hover:bg-white/[0.12]"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f5bd24] text-[#0d2461]">
                    <Check size={14} strokeWidth={3} />
                  </span>

                  <span className="text-sm font-semibold text-white">
                    {item}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
