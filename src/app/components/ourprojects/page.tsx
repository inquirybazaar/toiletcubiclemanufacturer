
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { handleCallClick } from "@/lib/track";

interface Project {
  number: string;
  title: string;
  description: string;
  image: string;
  details: string;
  features: string[];
}

const projects: Project[] = [
  {
    number: "01",
    title: "Luxury Toilet Cubicles",
    description:
      "Created for premium environments, our luxury cubicles bring together sophisticated finishes, premium materials, and precision detailing to make every washroom feel considered.",
    image: "/prod.webp",
    details:
      "Our luxury toilet cubicles are designed for premium commercial and hospitality environments where aesthetics, durability, and attention to detail matter. We offer refined finishes and practical configurations that create a sophisticated washroom experience.",
    features: [
      "Premium finishes",
      "Durable HPL materials",
      "Modern hardware",
      "Custom configurations",
    ],
  },
  {
    number: "02",
    title: "Urinal Modesty Panels",
    description:
      "Our urinal cubicle solutions are designed for busy washrooms, combining smart space utilization, durable construction, and easy maintenance.",
    image: "/uniNew.webp",
    details:
      "Megha Systems urinal partitions provide privacy and efficient space utilization for commercial, institutional, and high-traffic washrooms. Our systems are manufactured using durable materials designed for regular use and easy maintenance.",
    features: [
      "Efficient space utilization",
      "Easy to maintain",
      "Moisture-resistant materials",
      "Heavy-duty construction",
    ],
  },
  {
    number: "03",
    title: "Kids Toilet Cubicles",
    description:
      "Safe, comfortable, and thoughtfully designed, our kids' cubicles create welcoming washroom spaces with child-friendly proportions, durable materials, and vibrant finishes.",
    image: "/kids.webp",
    details:
      "Our kids toilet cubicles are designed around the needs of younger users. We focus on safe proportions, practical layouts, durable construction, and visually engaging finishes to create comfortable washrooms for schools, malls, recreational spaces, and other child-focused environments.",
    features: [
      "Child-friendly proportions",
      "Safe rounded detailing",
      "Durable materials",
      "Colourful finish options",
    ],
  },
];

const imageSizes =
  "(max-width: 1023px) 100vw, (max-width: 1400px) 45vw, 548px";

export default function OurProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const openProject = (project: Project) => {
    setSelectedProject(project);
  };

  const closeProject = () => {
    setSelectedProject(null);
  };

  // Handle modal scroll lock and Escape key
  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <section
        className="w-full overflow-hidden bg-white px-6 py-6 md:px-12 md:py-12 lg:px-16 xl:px-20"
        style={{
          fontFamily: "var(--font-jakarta), 'Helvetica Neue', sans-serif",
        }}
      >
        <div className="mx-auto max-w-[1400px]">
          <div className="grid grid-cols-1 gap-x-12 lg:grid-cols-2 xl:gap-x-20">

            {/* LEFT COLUMN */}
            <div className="flex flex-col justify-between gap-5">
              <div className="pt-2">
                <span className="mb-4 block text-[10px] font-bold uppercase tracking-[0.4em] text-neutral-400">
                  OUR CATEGORIES
                </span>

                <h2 className="mb-5 text-[2.6rem] leading-[1.08] tracking-[-0.02em] text-neutral-900 sm:text-5xl">
                  <span className="font-light text-neutral-500">
                    Solutions
                  </span>{" "}
                  <span className="font-extrabold">for</span>
                  <br />
                  <span className="font-extrabold">
                    Every Washroom.
                  </span>
                </h2>

                <p className="max-w-xl text-[15px] leading-[1.75] text-neutral-500">
                  Explore a complete range of toilet cubicle systems,
                  from everyday commercial applications to premium spaces,
                  kids&apos; washrooms, urinal partitions, and essential
                  hardware.
                </p>
              </div>

              <CategoryImage
                project={projects[0]}
                onClick={() => openProject(projects[0])}
              />

              <ProjectInfo project={projects[0]} />

              {/* CTA */}
              <div
                className="flex flex-col gap-6 rounded-3xl p-8"
                style={{ backgroundColor: "#f0eeec" }}
              >
                <div>
                  <h3 className="mb-3 text-2xl font-extrabold leading-tight tracking-[-0.02em] text-neutral-900 sm:text-[1.7rem]">
                    Let&apos;s Build Your Next Washroom.
                  </h3>

                  <p className="text-[13px] leading-[1.75] text-neutral-500">
                    From concept and customization to manufacturing and
                    installation, Megha Systems delivers complete toilet
                    cubicle solutions built around your space, requirements,
                    and vision.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 border-t border-neutral-300/60 pt-5">
                  <Link
                    href="/contact-us"
                    className="inline-flex items-center gap-2 rounded-full border border-neutral-400 px-6 py-3 text-xs font-bold uppercase tracking-widest text-neutral-900 transition-colors duration-300 hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
                  >
                    Start Your Project
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white">
                      <Phone className="h-4 w-4" />
                    </div>

                    <div>
                      <span className="block text-[10px] uppercase tracking-widest text-neutral-500">
                        Talk to Our Experts
                      </span>

                      <a
                        href="tel:+919873735713"
                        onClick={() =>
                          handleCallClick({
                            source: "Website",
                            obj: "N/A",
                          })
                        }
                        className="text-sm font-bold text-neutral-900 hover:text-neutral-600"
                      >
                        +91 9873735713
                      </a>

                      <br className="md:hidden" />

                      <a
                        href="tel:+919873735716"
                        onClick={() =>
                          handleCallClick({
                            source: "Website",
                            obj: "N/A",
                          })
                        }
                        className="text-sm font-bold text-neutral-900 hover:text-neutral-600 md:ml-2"
                      >
                        +91 9873735716
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="mt-10 flex flex-col gap-10 lg:mt-0">
              <CategoryImage
                project={projects[1]}
                onClick={() => openProject(projects[1])}
              />

              <ProjectInfo project={projects[1]} />

              <CategoryImage
                project={projects[2]}
                onClick={() => openProject(projects[2])}
              />

              <ProjectInfo project={projects[2]} />
            </div>

          </div>
        </div>
      </section>

      {/* CATEGORY MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-[#0d2461]/70 p-4 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                closeProject();
              }
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="relative max-h-[90vh] w-full max-w-[1000px] overflow-hidden rounded-[24px] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.25)]"
            >
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid max-h-[90vh] grid-cols-1 overflow-y-auto lg:grid-cols-2">

                {/* MODAL IMAGE */}
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 lg:aspect-auto lg:min-h-[600px]">
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(max-width: 1023px) 100vw, 500px"
                    quality={75}
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6">
                    <span className="text-6xl font-light leading-none text-white/50">
                      {selectedProject.number}
                    </span>
                  </div>
                </div>

                {/* MODAL CONTENT */}
                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                  <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#f0ad00]">
                    Megha Systems
                  </span>

                  <h2
                    id="project-modal-title"
                    className="mt-3 text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0d2461] sm:text-4xl"
                  >
                    {selectedProject.title}
                  </h2>

                  <div className="mt-6 h-px w-12 bg-[#f5bd24]" />

                  <p className="mt-6 text-sm leading-7 text-neutral-500 sm:text-[15px]">
                    {selectedProject.details}
                  </p>

                  <div className="mt-7 space-y-3">
                    {selectedProject.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-3"
                      >
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f5bd24]/15 text-[#0d2461]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                        </div>

                        <span className="text-sm font-medium text-neutral-700">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a
                      href="tel:+919873735713"
                      onClick={() => {
                        handleCallClick({
                          source: "Website",
                          obj: "N/A",
                        });
                        closeProject();
                      }}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#0d2461] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-[#102d7a]"
                    >
                      Get a Quote
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </a>

                    <button
                      type="button"
                      onClick={closeProject}
                      className="inline-flex items-center justify-center rounded-full border border-neutral-200 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-neutral-700 transition-colors hover:border-neutral-900 hover:bg-neutral-50"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* CATEGORY IMAGE */

function CategoryImage({
  project,
  onClick,
}: {
  project: Project;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View details about ${project.title}`}
      className="group block w-full cursor-pointer overflow-hidden rounded-3xl bg-neutral-100 text-left"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={imageSizes}
          quality={75}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-[#0d2461]/0 transition-colors duration-300 group-hover:bg-[#0d2461]/35" />

        {/* VIEW BUTTON */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
          <span className="rounded-full bg-white px-5 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0d2461] shadow-xl">
            View Details
          </span>
        </div>

        {/* CATEGORY NAME */}
        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/80">
              Category {project.number}
            </span>

            <h3 className="mt-1 text-lg font-bold text-white">
              {project.title}
            </h3>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0d2461]">
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>
      </div>
    </button>
  );
}

/* PROJECT INFO */

function ProjectInfo({ project }: { project: Project }) {
  return (
    <div className="flex items-start gap-5">
      <span
        className="shrink-0 select-none text-[3.5rem] font-light leading-none"
        style={{
          color: "#e2e8f0",
          letterSpacing: "-0.03em",
        }}
      >
        {project.number}
      </span>

      <div>
        <h3 className="mb-1.5 text-[1.15rem] font-bold tracking-[-0.01em] text-neutral-900">
          {project.title}
        </h3>

        <p className="max-w-xs text-[13px] leading-[1.7] text-neutral-500">
          {project.description}
        </p>
      </div>
    </div>
  );
}
