
"use client";

import React, { useState } from "react";
import { Plus, X, ChevronRight, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function FAQ({ city = "Delhi" }) {
  const faqs = [
    {
      id: 1,
      question: "What is a commercial toilet cubicle?",
      answer:
        "A commercial toilet cubicle is an individual restroom enclosure made using partition panels, doors and hardware to provide privacy in offices, malls, hotels, hospitals, schools and other commercial establishments.",
    },
    {
      id: 2,
      question: "Which material is best for commercial toilet cubicles?",
      answer:
        "HPL compact laminate is a popular choice for commercial toilet cubicles because of its moisture resistance, durability, easy maintenance and suitability for frequently used washrooms.",
    },
    {
      id: 3,
      question: `What is the price of commercial toilet cubicles in ${city}?`,
      answer:
        "The price depends on panel material, thickness, dimensions, hardware, number of cubicles and installation requirements. Contact Megha Systems for a project-specific quotation.",
    },
    {
      id: 4,
      question: "Can commercial toilet cubicles be customized?",
      answer:
        "Yes. Commercial toilet cubicles can be customized according to restroom dimensions, layout, number of compartments, panel specifications, colours and hardware requirements.",
    },
    {
      id: 5,
      question: "Where can commercial toilet cubicles be installed?",
      answer:
        "They are suitable for corporate offices, shopping malls, hotels, hospitals, schools, colleges, factories, airports, commercial buildings and public facilities.",
    },
    {
      id: 6,
      question: `Does Megha Systems provide installation services in ${city}?`,
      answer:
        "Megha Systems provides project-based restroom cubicle solutions with professional installation support, subject to project scope and location.",
    },
    {
      id: 7,
      question: "Can I order commercial toilet cubicles in bulk?",
      answer:
        "Yes. Commercial toilet cubicles can be supplied for bulk and institutional projects. Requirements can be evaluated according to project quantities, specifications and site conditions.",
    },
  ];

  const [openId, setOpenId] = useState(1);

  const toggleFAQ = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="relative overflow-hidden bg-[#f8faf9] px-4 py-16 font-sans text-[#142b3a] antialiased sm:px-8 sm:py-24">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#087f78]/[0.035]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#087f78]/[0.035]" />

      <div className="relative mx-auto grid w-full max-w-[1320px] grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">

        {/* LEFT COLUMN */}
        <div className="lg:col-span-5">
          <div className="flex flex-col space-y-8 lg:sticky lg:top-24">

            {/* Heading */}
            <div className="space-y-5">

              <span className="inline-flex items-center gap-2 rounded-full bg-[#dcefed] px-4 py-2 text-[11px] font-bold uppercase tracking-[2px] text-[#087f78]">
                <Sparkles size={14} />
                Frequently Asked Questions
              </span>

              <h2 className="text-[34px] font-bold leading-[1.15] tracking-tight text-[#142b3a] sm:text-[43px] lg:text-[48px]">
                Everything You Need to Know About Commercial Toilet Cubicles in{" "}
                <span className="text-[#087f78]">{city}</span>
              </h2>

              <p className="max-w-[490px] text-sm leading-8 text-[#68747b] sm:text-base">
                Find answers to common questions about commercial
                toilet cubicles, materials, customization and projects.
                Learn more about restroom partition solutions from
                Megha Systems.
              </p>

            </div>

            {/* Image Card */}
            <div className="group relative overflow-hidden rounded-[28px] border border-[#e4eaea] bg-white shadow-[0_15px_45px_rgba(20,43,58,0.08)]">

              <Image
                src="/assets/faq.webp"
                alt={`Commercial Toilet Cubicles in ${city}`}
                width={800}
                height={600}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[360px]"
              />

              {/* Image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#142b3a]/50 via-transparent to-transparent" />

              {/* Decorative arrow */}
              <div className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#087f78] text-white shadow-lg transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-[#087f78]">
                <ChevronRight className="h-5 w-5 stroke-[2.5]" />
              </div>

              {/* Bottom Badge */}
              <div className="absolute bottom-4 left-4 flex max-w-[90%] items-center gap-3 rounded-2xl bg-[#142b3a] p-3.5 pr-5 text-white shadow-xl sm:bottom-5 sm:left-5">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#087f78] text-white">
                  <Sparkles className="h-5 w-5" />
                </div>

                <div className="leading-tight">
                  <p className="text-sm font-bold tracking-wide">
                    Quality Restroom Solutions
                  </p>

                  <p className="mt-1 text-[11px] text-[#a9dcd4]">
                    Durable Cubicle Partitions
                  </p>
                </div>

              </div>
            </div>

            {/* Small information card */}
            <div className="flex items-center gap-4 rounded-2xl border border-[#e5ece8] bg-white p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#dcefed] text-[#087f78]">
                <Sparkles size={22} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#142b3a]">
                  Need Help With Your Project?
                </h3>
                <p className="mt-1 text-xs leading-5 text-[#68747b]">
                  Get in touch with Megha Systems for commercial
                  restroom requirements.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN - FAQ ACCORDION */}
        <div className="flex flex-col space-y-4 pt-1 lg:col-span-7">

          {faqs.map((faq, index) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                layout
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                }}
              >

                {isOpen ? (

                  /* OPEN FAQ */
                  <motion.div
                    layout
                    initial={{
                      opacity: 0.8,
                      scale: 0.98,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.25,
                      ease: "easeOut",
                    }}
                    className="overflow-hidden rounded-[22px] border border-[#087f78]/20 bg-white shadow-[0_12px_35px_rgba(20,43,58,0.08)] sm:rounded-[24px]"
                  >

                    <div className="p-2 pb-0">

                      <button
                        type="button"
                        onClick={() => toggleFAQ(faq.id)}
                        aria-expanded="true"
                        className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-[16px] bg-[#142b3a] px-5 py-5 text-left text-white transition-colors hover:bg-[#087f78] sm:px-6 sm:py-6"
                      >

                        <span className="flex items-start gap-3 text-sm font-semibold leading-6 tracking-tight sm:gap-4 sm:text-base lg:text-lg">
                          <span className="shrink-0 text-xs font-bold text-[#80d4c9] sm:text-sm">
                            {String(index + 1).padStart(2, "0")}
                          </span>

                          {faq.question}
                        </span>

                        <motion.div
                          initial={{ rotate: -90 }}
                          animate={{ rotate: 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#087f78] text-white shadow-sm"
                        >
                          <X className="h-4 w-4 stroke-[2.5]" />
                        </motion.div>

                      </button>

                    </div>

                    <AnimatePresence initial={false}>
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                        }}
                        transition={{
                          duration: 0.3,
                          ease: [0.04, 0.62, 0.23, 0.98],
                        }}
                        className="overflow-hidden"
                      >

                        <div className="px-5 py-6 sm:px-7 sm:py-7">
                          <div className="mb-4 h-[2px] w-12 rounded-full bg-[#087f78]" />

                          <p className="text-sm font-normal leading-8 text-[#68747b] sm:text-[15px]">
                            {faq.answer}
                          </p>
                        </div>

                      </motion.div>
                    </AnimatePresence>

                  </motion.div>

                ) : (

                  /* CLOSED FAQ */
                  <motion.button
                    layout
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    aria-expanded="false"
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-[20px] border border-[#e5ebea] bg-white px-5 py-5 text-left text-[#142b3a] shadow-[0_3px_12px_rgba(20,43,58,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#087f78]/40 hover:shadow-[0_10px_25px_rgba(20,43,58,0.07)] sm:rounded-[22px] sm:px-6 sm:py-6"
                  >

                    <span className="flex items-start gap-3 text-sm font-semibold leading-6 tracking-tight transition-colors group-hover:text-[#087f78] sm:gap-4 sm:text-base lg:text-lg">
                      <span className="shrink-0 text-xs font-bold text-[#a4b7b1] transition-colors group-hover:text-[#087f78] sm:text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {faq.question}
                    </span>

                    <motion.div
                      initial={{ rotate: 90 }}
                      animate={{ rotate: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eef5f2] text-[#087f78] transition-colors group-hover:bg-[#087f78] group-hover:text-white"
                    >
                      <Plus className="h-4 w-4 stroke-[2.5]" />
                    </motion.div>

                  </motion.button>

                )}

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
