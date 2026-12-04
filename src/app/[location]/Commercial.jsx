"use client"
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
    name: "Full SS Restroom Cubicle Systems",
    href: "/products/urinal-modesty-panels",
    image: "/citypg/uni.webp",
    number: "04",
    label: "Stainless Steel",
  },
];



// const customization = [
//   "Available restroom dimensions",
//   "Number of required cubicles",
//   "Panel thickness and material selection",
//   "Door and partition configurations",
//   "Hardware and fitting requirements",
//   "Colour and finish preferences",
//   "Site-specific installation requirements",
// ];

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
  <div className={`mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[3px] ${
    light ? "text-[#F5BD24]" : "text-[#142F6C]"
  }`}>
    <span className={`h-[2px] w-8 ${light ? "bg-[#F5BD24]" : "bg-[#142F6C]"}`} />
    {children}
  </div>
);

const SectionHeading = ({ children, light = false, className = "" }) => (
  <h2 className={`text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[46px] ${
    light ? "text-white" : "text-[#142b3a]"
  } ${className}`}>
    {children}
  </h2>
);

export default function RestRoom({ city = "Delhi" }) {
    const [open, setOpen] = useState(false);
  return (
    <main className="w-full overflow-hidden bg-[#fafbf9] text-[#142b3a]">

      {/* HERO */}
      <HeroC city={city} />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden bg-[#f5f7f4] py-20 sm:py-28 lg:py-32">
        <div className="pointer-events-none absolute -right-32 top-10 h-[450px] w-[450px] rounded-full border border-[#142F6C]/10" />
        <div className="pointer-events-none absolute -right-16 top-24 h-[320px] w-[320px] rounded-full border border-[#142F6C]/10" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">

            <div>
              <SectionLabel>Commercial Restroom Solutions</SectionLabel>

              <h2 className="max-w-[700px] text-[38px] font-bold leading-[1.13] tracking-[-1.5px] sm:text-5xl lg:text-[58px]">
                Commercial Toilet Cubicle Manufacturer in{" "}
                <span className="relative inline-block text-[#F5BD24]">
                  {city}
                  <span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-[#142F6C]/20" />
                </span>
              </h2>

              <p className="mt-8 max-w-[620px] text-base leading-8 text-[#68747b]">
                Megha Systems offers commercial toilet cubicle solutions
                for offices, shopping complexes, hotels, hospitals,
                educational institutions and industrial facilities.
                We focus on durable materials, functional layouts and
                professional finishing for modern commercial washrooms.
              </p>

              <p className="mt-4 max-w-[620px] text-base leading-8 text-[#68747b]">
                From individual restroom enclosures to large-scale
                commercial projects, our solutions can be planned
                according to your space, usage requirements and
                architectural specifications.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="/products"
                  className="group inline-flex items-center gap-4 rounded-full bg-[#F5BD24] px-7 py-4 
                  text-sm font-bold text-white  transition-all duration-300 hover:bg-[#142b3a]"
                >
                  Explore Solutions
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>

                <button
                  onClick={() => setOpen(true)}
                  className="inline-flex items-center gap-3 rounded-full border border-[#cbd6d9] px-7 py-4 text-sm font-bold text-[#142b3a] transition hover:border-[#142F6C] hover:bg-white hover:text-[#142F6C]"
                
                >
                  Get a Quotation
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="mt-12 flex items-center gap-4 border-t border-[#dce4e1] pt-7">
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
                  <span className="text-[#142b3a]">Functional Restroom Solutions</span>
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

              <div className="absolute -bottom-7 -left-5 max-w-[300px] rounded-2xl bg-[#142b3a] p-6 text-white shadow-2xl sm:-left-10 sm:p-7">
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
                  Functional partition systems for commercial and
                  institutional environments.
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
      <section id="commercial-solutions" className="bg-white py-12 sm:py-15">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">

          <div className="mb-14 grid gap-6 lg:grid-cols-[1fr_0.6fr] lg:items-end">
            <div>
              <SectionLabel>Our Product Range</SectionLabel>
              <SectionHeading>
                Commercial Toilet Cubicle & Partition Systems
              </SectionHeading>
            </div>

            <p className="max-w-[430px] text-sm leading-8 text-[#68747b] lg:justify-self-end">
              Explore our range of restroom partition products designed
              for different commercial spaces, layouts and usage needs.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <Link
                href={product.href}
                key={product.number}
                className="group relative overflow-hidden rounded-[22px] border border-[#e8edeb] bg-[#f7f9f7] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(20,43,58,0.12)]"
              >
                <div className="relative h-[300px] overflow-hidden bg-[#edf1f2]">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#142b3a]/40 via-transparent to-transparent opacity-60" />

                  <span className="absolute left-4 top-4 rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#142F6C]">
                    {product.label}
                  </span>

                  <span className="absolute bottom-4 left-5 text-4xl font-bold text-white/70">
                    {product.number}
                  </span>

                  <span className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#142F6C] text-white transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#142F6C]">
                    <ArrowUpRight size={21} />
                  </span>
                </div>

                <div className="flex min-h-[115px] items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="text-lg font-bold leading-6 text-[#142b3a]">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#142F6C]">
                      Explore Product
                    </p>
                  </div>
                  <MoveUpRight className="shrink-0 text-[#142F6C] opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" size={21} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

       {/* <ProjectSectionC city={city} /> */}

        <Afforable city={city} />

      {/* HPL SECTION */}
     <HPLToiletCubiclesC city={city} />

    

      {/* INDUSTRIAL APPLICATION */}
      
    <section className="bg-[#f7f9f8] py-16 md:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

 
    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div className="max-w-3xl">
        <span className="mb-3 inline-block text-sm font-semibold uppercase tracking-[0.18em] text-[#142F6C]">
          Industry Applications
        </span>

        <h2 className="text-3xl font-bold leading-tight text-[#183b38] md:text-4xl">
          Commercial Toilet Cubicle Solutions for Every Industry
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
          Every commercial facility has different restroom requirements.
          Megha Systems provides customized commercial toilet cubicle
          partitions suitable for different industries and high-traffic
          environments.
        </p>
      </div>

      
    </div>

   
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map((item, index) => (
        <article
          key={item.title}
          className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e1eae7] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#142F6C]/40 hover:shadow-xl"
        >
        
          <div className="mb-6 flex items-center justify-between">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#eaf4f1] text-[#142F6C] transition-colors duration-300 group-hover:bg-[#142F6C] group-hover:text-white">
              <Building2 size={26} strokeWidth={1.7} />
            </div>

            <span className="text-3xl font-bold text-[#e4eeeb] transition-colors duration-300 group-hover:text-[#b8d8d0]">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

       
          <div className="flex-1">
            <h3 className="mb-3 text-xl font-bold leading-snug text-[#183b38]">
              {item.title}
            </h3>

            <p className="text-sm leading-7 text-gray-600">
              {item.description}
            </p>
          </div>


          <div className="mt-6 h-1 w-12 rounded-full bg-[#142F6C] transition-all duration-300 group-hover:w-20" />
        </article>
      ))}
    </div>

    

  </div>
  </section>
      
    
     {/* // Customized Solutions */}
      {/* <section className="relative overflow-hidden bg-white py-20 sm:py-28">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#eaf5f0]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">

          <div className="mx-auto mb-14 max-w-[800px] text-center">
            <SectionLabel>
              Made for Your Project
            </SectionLabel>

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

              <a
                href="#commercial-contact"
                className="relative mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-[#142F6C] transition hover:bg-[#142F6C] hover:text-white"
              >
                Discuss Your Project
                <ArrowUpRight size={18} />
              </a>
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

      <WorkingSector city={city} />

      <ClientMarquee />

      {/* SERVICE LOCATIONS */}
      <section className="relative overflow-hidden bg-[#142b3a] py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[500px] w-[500px] rounded-full border border-white/[0.06]" />

        <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">

          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">

            <div>
              <SectionLabel light>Our Project Reach</SectionLabel>

              <SectionHeading light>
                Commercial Toilet Cubicles for Projects Across {city}
              </SectionHeading>

              <p className="mt-7 text-base leading-8 text-gray-300">
                Megha Systems provides commercial restroom cubicle
                solutions for projects across {city} and surrounding
                commercial areas.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-300">
                Whether your project involves a corporate office,
                retail complex, institutional building or industrial
                facility, we can help plan a suitable commercial
                toilet cubicle solution.
              </p>

              <div className="mt-9 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#142F6C]">
                  <MapPin size={23} />
                </div>
                <p className="text-sm font-semibold leading-6 text-[#F5BD24]">
                  Project-Based Supply & Installation Support
                </p>
              </div>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-white/[0.055] p-7 sm:p-10">
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase 
                  tracking-[3px] text-[#F5BD24]">
                    Location Coverage
                  </span>
                  <h3 className="mt-3 text-2xl font-bold">
                    Areas We Serve
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#142F6C]">
                  <MapPin size={23} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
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

       <PopupForm
              isOpen={open}
              onClose={() => setOpen(false)}
            />

    </main>
  );
}
