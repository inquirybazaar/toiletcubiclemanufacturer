"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Building2,
  ShieldCheck,
  Droplets,
  Wrench,
  Layers3,
  MapPin,
  Factory,
  Ruler,
  ClipboardCheck,
  MoveUpRight,
  Sparkles,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

import Faqc from "@/components/CommercialToilet/FAQC";
import Afforable from "@/components/RestroomCity/Afforable";
import WorkingSector from "@/components/RestroomCity/WorkingSector";
import ContactSection from "../components/contactUs/page";
import ClientMarquee from "../components/ClientMarquee/page";
import HeroC from "../../components/CommercialToilet/HeroC";
import WhyChooseToiletCubiclesC from "../../components/CommercialToilet/WhyChooseToiletCubicles";

import HPLToiletCubiclesC from "../../components/CommercialToilet/HPLToiletCubiclesC";
import PopupForm from "@/components/PopupForm";
import AuthorisedPartners from "@/components/AuthorisedPartners";
import { CommercialCities, toiletCubicleCities } from "@/CityData";
import { FaWhatsapp } from "react-icons/fa";

const products = [
  {
    name: "Black Maxi",
    href: "/products/black-maxi",
    image: "/citypg/Blackmaxi.webp",
    number: "01",
    label: "Premium Collection",
  },
  {
    name: "Premia",
    href: "/products/premia",
    image: "/citypg/Premia.webp",
    number: "02",
    label: "Modern Design",
  },
  {
    name: "Nylon Kiddiez",
    href: "/products/nylon-kiddiez",
    image: "/citypg/kids2.webp",
    number: "03",
    label: "For Kids",
  },
  {
    name: "Maxi",
    href: "/products/maxi",
    image: "/product/Maxi.webp",
    number: "04",
    label: "Stainless Steel",
  },
];

const customization = [
  "Available restroom dimensions",
  "Number of required cubicles",
  "Panel thickness and material selection",
  "Door and partition configurations",
  "Hardware and fitting requirements",
  "Colour and finish preferences",
  "Site-specific installation requirements",
];

const industries = [
  {
    title: "Corporate Offices & IT Parks",
    description:
      "Modern toilet cubicles designed for corporate offices, business centres and IT parks, offering privacy, professional aesthetics and practical restroom layouts.",
  },
  {
    title: "Shopping Malls & Retail Spaces",
    description:
      "Durable restroom partitions suitable for shopping malls, supermarkets, retail outlets and commercial complexes with frequent visitor movement.",
  },
  {
    title: "Hotels & Hospitality",
    description:
      "Elegant and functional toilet cubicles designed to complement modern hospitality interiors while maintaining privacy and ease of maintenance.",
  },
  {
    title: "Hospitals & Healthcare Facilities",
    description:
      "Practical restroom partition solutions designed for healthcare environments where hygiene, durability and easy cleaning are important.",
  },
  {
    title: "Schools & Universities",
    description:
      "Strong and functional toilet cubicles suitable for educational institutions, colleges, universities and training centres.",
  },
  {
    title: "Industrial & Manufacturing Facilities",
    description:
      "Heavy-duty restroom cubicle solutions for factories, manufacturing units, warehouses and employee facilities.",
  },
];

const locations = [
  "Connaught Place",
  "New Delhi",
  "Rohini",
  "Dwarka",
  "Janakpuri",
  "Saket",
  "Okhla Industrial Area",
  "Naraina Industrial Area",
  "Mayapuri",
  "Kirti Nagar",
  "Nehru Place",
  "Vasant Kunj",
  "Aerocity",
  "Wazirpur Industrial Area",
  "Bawana Industrial Area",
];

const SectionLabel = ({ children, light = false }) => (
  <div
    className={`mb-5 flex !items-center gap-3 text-[11px] !text-center font-bold uppercase tracking-[3px] ${
      light ? "text-[#F5BD24]" : "text-[#142F6C]"
    }`}
  >
    <span
      className={`h-[2px] w-8 ${light ? "bg-[#F5BD24]" : "bg-[#142F6C]"}`}
    />
    {children}
  </div>
);

const SectionHeading = ({ children, light = false, className = "" }) => (
  <h2
    className={`text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[46px] ${
      light ? "text-white" : "text-[#142b3a]"
    } ${className}`}
  >
    {children}
  </h2>
);

export default function RestRoom({ city = "Delhi" }) {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  return (
    <main className="w-full overflow-hidden bg-[#fafbf9] text-[#142b3a]">
      {/* HERO */}
      <HeroC city={city} />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#f5f7f4] py-6 sm:py-12">
        <div className="pointer-events-none absolute -right-32 top-10 h-[450px] w-[450px] rounded-full border border-[#142F6C]/10" />
        <div className="pointer-events-none absolute -right-16 top-24 h-[320px] w-[320px] rounded-full border border-[#142F6C]/10" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
            <div>
              <SectionLabel>Commercial Restroom Solutions</SectionLabel>

              <h2 className="max-w-[700px] text-3xl font-bold leading-[1.13] tracking-[-1.5px] sm:text-5xl lg:text-[58px]">
                Commercial Toilet Cubicle Manufacturer in{" "}
                <span className="relative inline-block text-[#F5BD24]">
                  {city}
                  <span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-[#142F6C]/20" />
                </span>
              </h2>

              <p className="mt-6 md:mt-8 max-w-[620px] text-base leading-6 text-[#68747b]">
                Megha Systems offers commercial toilet cubicle solutions for
                offices, shopping complexes, hotels, hospitals, educational
                institutions and industrial facilities. We focus on durable
                materials, functional layouts and professional finishing for
                modern commercial washrooms.
              </p>

              <p className="mt-4 max-w-[620px] text-base leading-6 text-[#68747b]">
                From individual restroom enclosures to large-scale commercial
                projects, our solutions can be planned according to your space,
                usage requirements and architectural specifications.
              </p>

              <div className="mt-5 md:mt-9 flex gap-2  md:gap-4">
                <a
                  href="/products"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#F5BD24] px-3 md:px-7 py-3 md:py-4 
                  text-sm font-bold text-white  transition-all duration-300 hover:bg-[#142b3a]"
                >
                  Explore Solutions
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>

                <button
                  onClick={() => setIsQuoteOpen(true)}
                  className="inline-flex items-center gap-3 rounded-full border border-[#cbd6d9] px-3 md:px-7 py-3 md:py-4  text-sm font-bold text-[#142b3a] transition hover:border-[#142F6C] hover:bg-white hover:text-[#142F6C]"
                >
                  Get a Quotation
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="mt-6 md:mt-12 flex items-center gap-4 border-t border-[#dce4e1] pt-7">
                <div className="flex -space-x-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#f5f7f4] bg-[#142F6C] text-white">
                    <Building2 size={17} />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#f5f7f4] bg-[#142b3a] text-white">
                    <ShieldCheck size={17} />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-[3px] border-[#f5f7f4] bg-[#d7e9e4] text-[#142F6C]">
                    <Wrench size={17} />
                  </span>
                </div>
                <p className="text-xs font-semibold leading-6 text-[#68747b]">
                  Commercial Spaces <br />
                  <span className="text-[#142b3a]">
                    Functional Restroom Solutions
                  </span>
                </p>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[580px]">
              <div className="absolute -right-4 -top-5 h-36 w-36 rounded-full bg-[#dcefed]" />

              <div className="relative overflow-hidden rounded-[180px_180px_24px_24px] bg-[#dce5e7] p-2">
                <Image
                  src="/citypg/Blackmaxi.webp"
                  alt="Commercial toilet cubicle partition solutions"
                  width={700}
                  height={600}
                  priority
                  className="h-[400px] w-full rounded-[175px_175px_18px_18px] object-cover sm:h-[520px]"
                />
              </div>

              <div className="absolute -bottom-7 -left-5 max-w-[300px] rounded-2xl bg-[#142b3a] p-4 text-white shadow-2xl sm:-left-10 sm:p-7">
                <div className="mb-4 flex items-center gap-2 text-[#F5BD24]">
                  <Sparkles size={17} />
                  <span className="text-[10px] font-bold uppercase tracking-[2px]">
                    Commercial Applications
                  </span>
                </div>
                <h3 className="text-xl font-bold">
                  Designed for Modern Restrooms
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-300">
                  Functional partition systems for commercial and institutional
                  environments.
                </p>
              </div>

              <div className="absolute -right-4 top-1/2 hidden h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full border border-[#142F6C]/30 bg-white text-[#142F6C] lg:flex">
                <ArrowUpRight size={30} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
     <section id="commercial-solutions" className="bg-white py-10 sm:py-13">
  <div className="mx-auto max-w-[1320px] px-3 lg:px-10">
    <div className="mb-7 md:mb-14 grid gap-4 md:gap-6 lg:grid-cols-[1fr_0.6fr] lg:items-end">
      <div>
        <SectionLabel>Our Product Range</SectionLabel>

        <SectionHeading>
          Commercial Toilet Cubicle & Partition Systems
        </SectionHeading>
      </div>

      <p className="max-w-[430px] text-sm leading-6 text-[#68747b] lg:justify-self-end">
        Explore our range of restroom partition products designed for
        different commercial spaces, layouts and usage needs.
      </p>
    </div>

    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {products.map((product) => (
        <div
          key={product.number}
          className="group relative overflow-hidden rounded-[22px] border border-[#e8edeb] bg-[#f7f9f7] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(20,43,58,0.12)]"
        >
          {/* Product Image */}
          <Link href={product.href} className="block">
            <div className="relative h-[140px] md:h-[220px] overflow-hidden bg-[#edf1f2]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                sizes="(max-width: 1023px) 50vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#142b3a]/40 via-transparent to-transparent opacity-60" />

              <span className="hidden md:absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[8px] md:text-[10px] font-bold uppercase tracking-wider text-[#142F6C]">
                {product.label}
              </span>

              <span className="absolute bottom-4 left-5 text-4xl font-bold text-white/70">
                {product.number}
              </span>

              <span className="absolute bottom-2 right-4 flex h-7 w-7 md:h-11 md:w-11 items-center justify-center rounded-full bg-[#142F6C] text-white transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#142F6C]">
                <ArrowUpRight className="size-4 md:size-5" />
              </span>
            </div>
          </Link>

          {/* Product Details */}
          <div className="p-3 md:p-5">
            <Link href={product.href}>
              <h3 className="text-lg font-bold leading-6 text-[#142b3a]">
                {product.name}
              </h3>
            </Link>

            {/* Explore Product & WhatsApp */}
            <div className="mt-2 flex items-center justify-between gap-2">
              <Link
                href={product.href}
                className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-[#142F6C] transition-colors hover:text-[#b68b00]"
              >
                Explore Product
              </Link>

              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/919873735713?text=${encodeURIComponent(
                  `Hello Megha Systems, I am interested in ${product.name}. Please share more details and pricing.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Enquire about ${product.name} on WhatsApp`}
                title="Enquire on WhatsApp"
                className="flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm transition-all duration-300 hover:scale-110 hover:bg-[#128C7E] hover:shadow-lg"
              >
                <FaWhatsapp className="size-[18px] md:size-[22px]" />
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* <ProjectSectionC city={city} /> */}

      <Afforable city={city} />

      <AuthorisedPartners />

      {/* HPL SECTION */}
      {/* <HPLToiletCubiclesC city={city} /> */}

      {/* BOTTOM CTA */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-0 md:mt-14  bg-[#10243f] p-7 sm:p-10 lg:p-12 w-7x1"
      >
        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl border-l-4 border-[#f5bd24] pl-5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f5bd24]">
              Megha Systems
            </span>

            <h3 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
              Let's Build Your Next Washroom.
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/65">
              From premium toilet cubicles to customized urinal partitions and
              kids washroom solutions, we help you create functional and modern
              restroom spaces.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsQuoteOpen(true)}
            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#f5bd24] px-7 py-4 text-xs font-black uppercase tracking-wider text-[#10243f] transition-all duration-300 hover:bg-white"
          >
            Discuss Your Project
            <ArrowRight size={17} />
          </button>
        </div>
      </motion.div>

      <WorkingSector city={city} />

      {/* // Customized Solutions */}
      {/* <section className="relative overflow-hidden bg-white py-15 sm:py-17">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#eaf5f0]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">

          <div className="mx-auto mb-14 max-w-[800px] text-center">
       

            <SectionHeading>
              Customized Commercial Toilet Cubicle Partitions
            </SectionHeading>

            <p className="mt-6 text-base leading-8 text-[#68747b]">
              Every commercial restroom has different space, layout
              and usage requirements. Megha Systems offers customized
              toilet cubicle partition solutions to accommodate
              different architectural and functional requirements.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">

            <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#142b3a] p-8 text-white sm:p-11">
              <div className="absolute -bottom-28 -right-20 h-80 w-80 rounded-full border-[45px] border-white/[0.035]" />

              <div className="relative">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#142F6C]">
                  <Ruler size={30} />
                </div>

                <h3 className="mt-9 max-w-[420px] text-3xl font-bold leading-tight">
                  Planned Around Your Requirements
                </h3>

                <p className="mt-5 max-w-[440px] text-sm leading-8 text-gray-300">
                  We work with architects, interior designers,
                  contractors, builders and project management
                  teams to deliver suitable restroom partition
                  solutions.
                </p>
              </div>

              <button
                onClick={() => setIsQuoteOpen(true)}
                className="relative mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#142F6C] transition hover:bg-[#142F6C] hover:text-white"
              >
                Discuss Your Project
                <ArrowUpRight size={18} />
              </button>
            </div>

            <div className="grid content-center gap-3 sm:grid-cols-2">
              {customization.map((item, index) => (
                <div
                  key={index}
                  className="group flex items-start gap-4 rounded-2xl border border-[#e5ebed] bg-[#f8faf9] p-5 transition duration-300 hover:border-[#142F6C]/40 hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#dcefed] text-[#142F6C] transition group-hover:bg-[#142F6C] group-hover:text-white">
                    <Check size={17} strokeWidth={3} />
                  </span>

                  <p className="pt-1 text-sm font-semibold leading-6 text-[#354651]">
                    {item}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>  */}

      {/* WHY CHOOSE */}
      <WhyChooseToiletCubiclesC city={city} />

      <ClientMarquee />

      {/* SERVICE LOCATIONS */}
      <section className="relative overflow-hidden bg-[#142b3a] py-6 text-white sm:py-12">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid gap-6 md:gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel light>Our Project Reach</SectionLabel>

              <SectionHeading light>
                Commercial Toilet Cubicles for Projects Across {city}
              </SectionHeading>

              <p className="mt-5 md:mt-7 text-base leading-6 text-gray-300">
                Megha Systems provides commercial restroom cubicle solutions for
                projects across {city} and surrounding commercial areas.
              </p>

              <p className="mt-4 text-base leading-6 text-gray-300">
                Whether your project involves a corporate office, retail
                complex, institutional building or industrial facility, we can
                help plan a suitable commercial toilet cubicle solution.
              </p>

              <div className="mt-4 md:mt-9 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#142F6C]">
                  <MapPin size={23} />
                </div>
                <p className="text-sm font-semibold leading-6 text-[#F5BD24]">
                  Project-Based Supply & Installation Support
                </p>
              </div>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-white/[0.055] p-5 sm:p-10">
              <div className="mb-4 md:mb-8 flex items-center justify-between">
                <div>
                  <span
                    className="text-[10px] font-bold uppercase 
                  tracking-[3px] text-[#F5BD24]"
                  >
                    Location Coverage
                  </span>
                  <h3 className="mt-3 text-2xl font-bold">Areas We Serve</h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#142F6C]">
                  <MapPin size={23} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-5 sm:grid-cols-3">
                {locations.map((location, index) => (
                  <div
                    key={index}
                    className="group flex items-start gap-3 text-sm text-gray-300 transition hover:text-white"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F5BD24] transition group-hover:scale-150" />
                    {location}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <Faqc city={city} />

      {/* CONTACT */}
      <div id="contact">
        <ContactSection />
      </div>

      {/* Our Supply Network  */}

      <section className="w-full bg-[#f5f7fa] py-6 md:py-13">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {/* Heading */}
          <div className="mx-auto mb-6 max-w-3xl text-center">
            <span className="mb-2 inline-block text-sm font-semibold uppercase tracking-[0.2em] text-[#1f306d]">
              Our Supply Network
            </span>

            <h2 className="text-3xl font-bold leading-tight text-[#1f1f1f] sm:text-4xl ">
              Commercial Toilet Cubicle Manufacturer Supply Network
            </h2>
          </div>

          {/* Cities */}
          <div className="w-full">
            <div className="flex flex-wrap items-center justify-center gap-y-2 text-sm font-medium text-gray-600">
              {CommercialCities.map((city, index) => (
                <div key={`${city.href}-${index}`}>
                  <Link
                    href={city.href}
                    className="transition-colors duration-200 hover:text-[#1f306d]"
                  >
                    {city.label}
                  </Link>

                  {index !== CommercialCities.length - 1 && (
                    <span className="mx-2 text-gray-400">|</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PopupForm isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </main>
  );
}
