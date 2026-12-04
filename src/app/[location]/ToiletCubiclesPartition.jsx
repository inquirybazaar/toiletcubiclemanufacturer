
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    Check,
    ArrowRight,

    CheckCircle2,
    ShieldCheck,
    Droplets,
    Layers3,
    Building2,
    Hotel,
    GraduationCap,
    Factory,
    Hospital,
    ShoppingBag,
    Ruler,
    Wrench,
    Palette,
    Settings2,
    BadgeCheck,
    ClipboardCheck,
    Headphones,
    ChevronDown,
    MapPin,
    Phone,
    MessageCircle,
    Sparkles,
    Maximize2,
} from "lucide-react";
import ClientMarquee from "../components/ClientMarquee/page";
import ContactSection from "../components/contactUs/page";
import BuyNowBanner from "../components/BuyNowBanner/page";
import PopupForm from "@/components/PopupForm";


const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
};

const applications = [
    {
        title: "Office Toilet Cubicles",
        desc: "Modern toilet cubicle partitions for corporate offices, IT parks, business centres and commercial buildings.",
        icon: Building2,
        image: "/images/office-toilet-cubicles.webp",
    },
    {
        title: "Shopping Mall Partitions",
        desc: "Durable toilet partition solutions for shopping malls, retail complexes, supermarkets and entertainment centres.",
        icon: ShoppingBag,
        image: "/images/mall-toilet-cubicles.webp",
    },
    {
        title: "Hotel Toilet Cubicles",
        desc: "Functional and aesthetically appealing cubicle partitions for hotels, restaurants, resorts and hospitality spaces.",
        icon: Hotel,
        image: "/images/hotel-toilet-cubicles.webp",
    },
    {
        title: "Hospital Toilet Partitions",
        desc: "Practical partition solutions for hospitals, clinics and healthcare facilities where convenient cleaning matters.",
        icon: Hospital,
        image: "/images/hospital-toilet-cubicles.webp",
    },
    {
        title: "School & College Partitions",
        desc: "Strong and functional toilet partitions for schools, colleges, universities and educational institutions.",
        icon: GraduationCap,
        image: "/images/school-toilet-cubicles.webp",
    },
    {
        title: "Industrial Toilet Partitions",
        desc: "Reliable partition solutions for manufacturing facilities, factories, warehouses and employee washrooms.",
        icon: Factory,
        image: "/images/industrial-toilet-cubicles.webp",
    },
];

const materials = [
    {
        number: "01",
        title: "HPL Toilet Cubicle Partitions",
        tag: "Commercial Applications",
        description:
            "HPL (High Pressure Laminate) toilet cubicle partitions are widely used in modern commercial washrooms. They offer a combination of durability, moisture resistance and attractive surface finishes.",
        features: [
            "Moisture-resistant properties",
            "Durable compact laminate panels",
            "Easy-to-maintain surfaces",
            "Multiple colours and finishes",
        ],
        image: "/luxe4.jpeg",
    },
    {
        number: "02",
        title: "HDF Toilet Cubicle Partitions",
        tag: "Selected Indoor Applications",
        description:
            "HDF (High Density Fibreboard) partition solutions are another option for selected indoor restroom applications. They can be considered according to the project environment, specifications and maintenance requirements.",
        features: [
            "Suitable for selected indoor applications",
            "Different panel configurations",
            "Customised dimensions",
            "Project-specific material selection",
        ],
        image: "/p4.webp",
    },
    {
        number: "03",
        title: "Customized Toilet Cubicle Partitions",
        tag: "Made Around Your Layout",
        description:
            "Customized toilet cubicle partitions are designed according to available restroom dimensions, architectural layouts and specific project requirements.",
        features: [
            "Custom panel dimensions",
            "Different door configurations",
            "Choice of colours and finishes",
            "Project-specific hardware selection",
        ],
        image: "/1.png",
    },
];

const benefits = [
    {
        title: "Privacy & Convenience",
        desc: "Individual cubicles provide privacy and separate restroom spaces for multiple users.",
        icon: ShieldCheck,
    },
    {
        title: "Efficient Space Utilization",
        desc: "Partition systems help organize available restroom space and create individual compartments.",
        icon: Maximize2,
    },
    {
        title: "Easy Maintenance",
        desc: "Appropriate partition materials and smooth surface finishes support convenient cleaning.",
        icon: Droplets,
    },
    {
        title: "Modern Appearance",
        desc: "Different colours, textures and finishes complement contemporary washroom interiors.",
        icon: Sparkles,
    },
    {
        title: "Durable Construction",
        desc: "Quality partition materials and suitable hardware help support regular commercial usage.",
        icon: Layers3,
    },
    {
        title: "Customized Configurations",
        desc: "Partitions can be planned according to restroom layouts, dimensions and cubicle quantity.",
        icon: Settings2,
    },
];

const customizations = [
    { title: "Panel Height & Width", icon: Ruler },
    { title: "HPL or HDF Board Selection", icon: Layers3 },
    { title: "Panel Thickness", icon: Maximize2 },
    { title: "Door Size & Configuration", icon: Building2 },
    { title: "Partition Layout", icon: Settings2 },
    { title: "Hardware & Fittings", icon: Wrench },
    { title: "Colour & Surface Finish", icon: Palette },
    { title: "Installation Configuration", icon: ClipboardCheck },
];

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
const Projects = [
    {
        number: "01",
        title: "Luxury Toilet Cubicles",
        tag: "Premium Washroom Solutions",
        image: "/product/Premia.webp",

        details: "Megha Systems offers premium toilet cubicle solutions featuring high-quality materials, refined finishes and carefully selected hardware. Our luxury range is suitable for hotels, corporate offices, shopping malls and other premium commercial establishments. Custom configurations and finishes can be selected according to individual project requirements.",
        features: [
            "Premium Gold PVD hardware",
            "Grade 316 components",
            "Elegant and modern finishes",
            "Customized configurations",
        ],
        category: "PREMIUM RANGE",
    },
    {
        number: "02",
        title: "Urinal Modesty Panels",
        tag: "Privacy & Functionality",
        image: "/product/Commercial Urinal Partitions.webp",


        details: "Megha Systems manufactures commercial urinal partitions using compact-grade laminate materials. These panels help create individual privacy zones in shared washrooms while maintaining an organized layout. Available configurations can be adapted to suit different washroom dimensions and project specifications.",
        features: [
            "Compact-grade laminate",
            "Minimum 12 mm thickness",
            "Privacy-focused design",
            "Durable mounting hardware",
        ],
        category: "URINAL PARTITIONS",
    },
    {
        number: "03",
        title: "Kids Toilet Cubicles",
        tag: "Child-Friendly Designs",
        image: "/product/Kiddiez.webp",
        details:
            "Megha Systems kids toilet cubicles are designed for educational institutions and other environments used by children. The solutions focus on appropriate dimensions, practical functionality, durable construction and attractive finishes. Configurations can be customized according to the available washroom space and project requirements.",
        features: [
            "Child-friendly proportions",
            "Colourful finish options",
            "Durable construction",
            "Customized dimensions",
        ],
        category: "KIDS RANGE",
    },
];

const localities = [
    "Connaught Place",
    "Rohini",
    "Dwarka",
    "Janakpuri",
    "Saket",
    "Nehru Place",
    "Okhla Industrial Area",
    "Naraina Industrial Area",
    "Mayapuri",
    "Kirti Nagar",
    "Wazirpur Industrial Area",
    "Bawana Industrial Area",
    "Vasant Kunj",
    "Aerocity",
    "New Delhi",
];

const faqs = [
    {
        q: "What is a toilet cubicle partition?",
        a: "A toilet cubicle partition is a panel-based enclosure system used to create individual restroom compartments. It generally consists of partition panels, doors, supporting structures and hardware fittings to provide privacy and organized washroom spaces.",
    },
    {
        q: "Which material is best for toilet cubicle partitions?",
        a: "HPL compact laminate is a popular option for commercial toilet cubicle partitions because of its moisture resistance, durability, easy maintenance and suitability for frequently used washrooms.",
    },
    {
        q: "What are the different types of toilet cubicle partitions?",
        a: "Common options include HPL toilet cubicle partitions, HDF toilet cubicle partitions and customized partition systems. The appropriate choice depends on the application, environmental conditions and project specifications.",
    },
    {
        q: "What is the price of toilet cubicle partitions in the city?",
        a: "The price depends on the material, board thickness, panel dimensions, hardware fittings, design and installation requirements. Contact Megha Systems for a customized quotation.",
    },
    {
        q: "Can toilet cubicle partitions be customized?",
        a: "Yes. Toilet cubicle partitions can be customized according to restroom dimensions, panel height, width, thickness, colour, finish, door configuration and hardware requirements.",
    },
    {
        q: "Where can toilet cubicle partitions be installed?",
        a: "Toilet cubicle partitions are suitable for corporate offices, shopping malls, hotels, restaurants, hospitals, schools, colleges, factories, airports and public washrooms.",
    },
    {
        q: "Are HPL toilet cubicle partitions suitable for commercial use?",
        a: "Yes. HPL compact laminate partitions are suitable for many commercial washroom environments because of their durability, moisture resistance and convenient maintenance.",
    },
    {
        q: "Does Megha Systems provide bulk toilet cubicle partitions?",
        a: "Yes. Megha Systems caters to bulk and project-based requirements for commercial and institutional establishments. Contact the team with your project details for a quotation.",
    },
];

export default function ToiletCubiclePartition({ city = "Delhi" }) {
    const [isQuoteOpen, setIsQuoteOpen] = useState(false);

    return (
        <main className="overflow-hidden bg-white text-[#243247]">

            {/* =====================================================
          HERO SECTION
      ====================================================== */}
            <section className="relative min-h-[520px] overflow-hidden bg-[#0d2461]">

                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage:
                            "url('https://media.istockphoto.com/id/880805138/photo/public-toilet.jpg?s=612x612&w=0&k=20&c=QcIBgwcsBDnfJTRsggKHSlu2-H5G8c1s2RN8qLGujNE=')",
                    }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-[#07183f]/75" />

                {/* Decorative Circles */}
                <div className="absolute -right-32 -top-32 h-[420px] w-[420px] rounded-full border border-white/10" />
                <div className="absolute -right-20 -top-20 h-[280px] w-[280px] rounded-full border border-white/10" />

                <div className="absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-[#f5bd24]/10 blur-[100px]" />

                {/* Content */}
                <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1536px] items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-12 xl:px-16">

                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex max-w-6xl flex-col items-center"
                    >

                        {/* Label */}
                        <div className="mb-5">
                            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                                Premium Restroom Solutions
                            </span>
                        </div>

                        {/* Heading */}
                        <h1 className="text-3xl flex font-extrabold flex-wrap justify-center text-nowrap  leading-[0.9]  text-white sm:text-6xl">
                            Toilet Cubicle Partition

                            <span className="text-[#f5bd24] ml-4">
                                in {city}
                            </span>
                        </h1>


                        {/* Hero Stats */}
                        <div className="mt-8 flex flex-wrap justify-center gap-8 border-t border-white/15 pt-5">

                            {/* Experience */}
                            <div className="min-w-[120px]">
                                <div className="text-3xl font-extrabold text-white">
                                    25<span className="text-[#f5bd24]">+</span>
                                </div>

                                <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                                    Years Experience
                                </div>
                            </div>

                            {/* Projects */}
                            <div className="min-w-[120px]">
                                <div className="text-3xl font-extrabold text-white">
                                    5,000<span className="text-[#f5bd24]">+</span>
                                </div>

                                <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                                    Projects
                                </div>
                            </div>

                            {/* Coverage */}
                            <div className="min-w-[120px]">
                                <div className="text-3xl font-extrabold text-white">
                                    Pan<span className="text-[#f5bd24]"> India</span>
                                </div>

                                <div className="mt-1 text-xs uppercase tracking-wider text-white/50">
                                    Service Coverage
                                </div>
                            </div>

                        </div>
                    </motion.div>
                </div>

                {/* Bottom Shape */}
                <div className="absolute bottom-0 left-0 right-0 h-8 bg-white [clip-path:polygon(0_100%,100%_100%,100%_0,70%_65%,35%_20%,0_70%)]" />

            </section>
            {/* =====================================================
    INTRODUCTION
====================================================== */}
            <section className="relative overflow-hidden bg-white py-14 sm:py-12">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">

                        {/* LEFT CONTENT */}
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="mb-6 flex items-center gap-3">
                                <span className="h-[2px] w-10 bg-[#f5bd24]" />
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b68b00]">
                                    About Our Solutions
                                </span>
                            </div>

                            <h2 className="max-w-xl text-3xl font-black leading-[1.2] text-[#10243f] sm:text-4xl lg:text-[43px]">
                                Functional Washroom Spaces Start with the Right Partitions
                            </h2>

                            <div className="mt-7 h-1 w-20 rounded-full bg-[#f5bd24]" />

                            <div className="mt-7 space-y-5">
                                <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                    Toilet cubicle partitions are an essential component
                                    of modern commercial washrooms. They help create
                                    separate restroom compartments while maintaining
                                    privacy, hygiene and organized space management.
                                </p>

                                <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                    Megha Systems offers customized toilet cubicle
                                    partition solutions for different types of
                                    establishments. Whether you require partitions for
                                    new construction or an existing washroom renovation,
                                    we provide solutions according to your requirements.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setIsQuoteOpen(true)}
                                className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#10243f] px-7 py-4 text-sm font-bold text-white transition-all duration-300 hover:bg-[#f5bd24] hover:text-[#10243f]"
                            >
                                Discuss Your Project

                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-1">
                                    <ArrowUpRight size={17} />
                                </span>
                            </button>
                        </motion.div>

                        {/* RIGHT IMAGE DESIGN */}
                        <motion.div
                            initial={{ opacity: 0, x: 35 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            {/* Decorative background */}
                            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-tr-[50px] border-r-[8px] border-t-[8px] border-[#f5bd24] sm:-right-7 sm:-top-7" />

                            <div className="relative z-10 overflow-hidden rounded-[24px] bg-[#e9edf1] p-2 shadow-xl">
                                <div className="relative h-[350px] overflow-hidden rounded-[18px] sm:h-[430px]">
                                    <Image
                                        src="/WhatsApp%20Image%202026-09-14%20at%206.17.59%20PM.jpeg"
                                        alt="Modern commercial toilet cubicle partition installation"
                                        fill
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                </div>
                            </div>

                            {/* Bottom information panel */}
                            <div className="relative z-20 -mt-10 ml-5 mr-5 rounded-xl border border-gray-100 bg-white p-5 shadow-lg sm:ml-10 sm:mr-10 sm:p-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-1 rounded-full bg-[#f5bd24]" />

                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b68b00]">
                                            Megha Systems
                                        </span>

                                        <h3 className="mt-1 text-base font-extrabold text-[#10243f] sm:text-lg">
                                            Modern Toilet Cubicle Partitions
                                        </h3>
                                    </div>
                                </div>
                            </div>

                            {/* Decorative bottom accent */}
                            <div className="absolute -bottom-5 -left-5 -z-0 h-24 w-24 rounded-bl-[45px] border-b-[8px] border-l-[8px] border-[#10243f]" />
                        </motion.div>

                    </div>
                </div>
            </section>

            <ClientMarquee />


            {/* =====================================================
          APPLICATIONS
      ====================================================== */}

            <section
                className="relative overflow-hidden bg-[#f3f6fa] py-14 sm:py-12"
                id="applications"
            >
                {/* Background decorations */}
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-[45px] border-[#e7edf5]" />
                <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full border-[35px] border-[#e7edf5]" />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* SECTION HEADER */}
                    <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

                        <div className="max-w-2xl">
                            <div className="inline-flex items-center gap-3 rounded-full border border-[#10243f]/15 bg-white px-4 py-2">
                                <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />
                                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#10243f]">
                                    Where Our Solutions Fit
                                </span>
                            </div>

                            <h2 className="mt-6 text-3xl font-black leading-tight text-[#10243f] sm:text-4xl lg:text-[42px]">
                                Toilet Cubicle Partition Solutions for Different Applications
                            </h2>

                            <div className="mt-6 h-1.5 w-24 rounded-full bg-[#f5bd24]" />
                        </div>

                        <p className="max-w-md text-sm leading-8 text-gray-600 sm:text-base">
                            Customized restroom partition solutions for
                            commercial, institutional and industrial environments.
                        </p>
                    </div>

                    {/* APPLICATION CARDS */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                        {applications.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeUp}
                                    transition={{ duration: 0.5, delay: index * 0.08 }}
                                    className="group relative overflow-hidden rounded-2xl border border-[#dfe5ed] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#f5bd24] hover:shadow-xl sm:p-8"
                                >
                                    {/* Card number */}
                                    <span className="absolute right-7 top-7 text-xs font-black tracking-[0.15em] text-gray-300">
                                        0{index + 1}
                                    </span>

                                    <div className="relative mb-4 sm:mb-7 flex h-12 w-12 sm:h-[76px] sm:w-[76px] items-center justify-center rounded-xl sm:rounded-2xl bg-[#10243f] text-white transition-all duration-300 group-hover:bg-[#f5bd24] group-hover:text-[#10243f] group-hover:rotate-[-5deg]">
                                        <Icon size={24} className="sm:hidden" strokeWidth={1.7} />
                                        <Icon size={34} className="hidden sm:block" strokeWidth={1.7} />

                                        <span className="absolute -bottom-1 -right-1 h-3 w-3 sm:h-4 sm:w-4 rounded-full border-[3px] border-white bg-[#f5bd24] transition-colors group-hover:bg-[#10243f]" />
                                    </div>

                                    <h3 className="max-w-xs text-base sm:text-xl font-black leading-snug text-[#10243f]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 sm:mt-4 text-xs sm:text-sm leading-6 sm:leading-7 text-gray-600">
                                        {item.desc}
                                    </p>

                                    {/* Bottom accent */}
                                    <div className="mt-7 flex items-center justify-between border-t border-gray-100 pt-5">
                                        <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#b68b00]">
                                            Our Applications
                                        </span>

                                        <div className="h-8 w-8 rounded-full border border-[#dfe5ed] flex items-center justify-center text-[#10243f] transition-all duration-300 group-hover:border-[#f5bd24] group-hover:bg-[#f5bd24]">
                                            <ArrowUpRight size={17} />
                                        </div>
                                    </div>

                                    {/* Bottom hover line */}
                                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#f5bd24] transition-all duration-500 group-hover:w-full" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
            {/* =====================================================
          PARTITION TYPES
      ====================================================== */}
            <section
                id="solutions"
                className="relative overflow-hidden bg-[#f3f6fa] py-16 sm:py-24"
            >
                {/* Background Decoration */}
                <div className="pointer-events-none absolute -right-36 top-10 h-96 w-96 rounded-full border-[45px] border-[#e8edf5]" />

                <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full border-[40px] border-[#e8edf5]" />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    {/* SECTION HEADER */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mx-auto mb-14 max-w-3xl text-center"
                    >
                        <span className="inline-flex items-center gap-3 rounded-full border border-[#10243f]/15 bg-white px-5 py-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#10243f]">
                            <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />
                            Explore Our Products
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-[#10243f] sm:text-4xl lg:text-[44px]">
                            Our Toilet Cubicle{" "}
                            <span className="text-[#e9ad12]">
                                Solutions
                            </span>
                        </h2>

                        <div className="mx-auto mt-6 h-1.5 w-24 rounded-full bg-[#f5bd24]" />

                        <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
                            Discover our range of premium toilet cubicles,
                            urinal modesty panels and child-friendly washroom
                            solutions. Megha Systems offers customized
                            partition solutions for different commercial
                            and institutional requirements.
                        </p>
                    </motion.div>

                    {/* PRODUCT LIST */}
                    <div className="space-y-8 sm:space-y-12">

                        {Projects.map((item, index) => (
                            <motion.div
                                key={item.number}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6 }}
                                className={`grid overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-sm transition-all duration-500 hover:shadow-xl lg:grid-cols-2 ${index % 2 !== 0
                                        ? "lg:[&>div:first-child]:order-2"
                                        : ""
                                    }`}
                            >

                                {/* PRODUCT IMAGE */}
                                <div className="relative min-h-[300px] overflow-hidden bg-[#e8edf3] sm:min-h-[380px] lg:min-h-[430px]">

                                    <Image
                                        src={item.image}
                                        alt={`${item.title} by Megha Systems`}
                                        fill
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-[#081a36]/90 via-[#10243f]/10 to-transparent" />

                                    <div className="absolute left-5 top-5 rounded-lg bg-[#f5bd24] px-4 py-2 text-[10px] font-black uppercase tracking-wider text-[#10243f] shadow-lg sm:left-7 sm:top-7">
                                        {item.category}
                                    </div>

                                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-9">
                                        <span className="text-5xl font-black leading-none text-white/40 sm:text-6xl">
                                            {item.number}
                                        </span>

                                        <h3 className="mt-3 text-2xl font-black text-white sm:text-3xl">
                                            {item.title}
                                        </h3>

                                        <div className="mt-4 h-1 w-16 rounded-full bg-[#f5bd24]" />
                                    </div>

                                    <div className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#10243f] shadow-lg">
                                        <ArrowUpRight size={22} />
                                    </div>
                                </div>

                                {/* PRODUCT CONTENT */}
                                <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-11">

                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-black tracking-[0.2em] text-[#b68b00]">
                                            PRODUCT {item.number}
                                        </span>

                                        <span className="h-px flex-1 bg-gray-200" />
                                    </div>

                                    <h3 className="mt-5 text-2xl font-black leading-tight text-[#10243f] sm:text-3xl">
                                        {item.title}
                                    </h3>

                                    <div className="mt-5 h-1.5 w-16 rounded-full bg-[#f5bd24]" />

                                    {/* <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
                  {item.description}
                </p>

                <p className="mt-4 text-sm leading-8 text-gray-600">
                  {item.details}
                </p> */}

                                    {/* FEATURES */}
                                    <div className="mb-5 mt-7 flex items-center gap-3">
                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 text-[#10243f]"
                                        />

                                        <h4 className="text-xs font-black uppercase tracking-[0.15em] text-[#10243f]">
                                            Key Features
                                        </h4>
                                    </div>

                                    <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
                                        {item.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-start gap-3"
                                            >
                                                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#10243f] text-white">
                                                    <Check size={12} />
                                                </div>

                                                <span className="text-xs font-semibold leading-6 text-gray-600">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA */}
                                    <div className="mt-8 border-t border-gray-100 pt-6">
                                        <button
                                            type="button"
                                            onClick={() => setIsQuoteOpen(true)}
                                            className="group inline-flex items-center gap-3 rounded-full bg-[#10243f] px-6 py-3.5 text-xs font-extrabold text-white transition-all duration-300 hover:bg-[#f5bd24] hover:text-[#10243f]"
                                        >
                                            Discuss Your Requirements

                                            <ArrowUpRight
                                                size={17}
                                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                            />
                                        </button>
                                    </div>

                                </div>
                            </motion.div>
                        ))}

                    </div>

                    {/* BOTTOM CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mt-14 rounded-2xl bg-[#10243f] p-7 sm:p-10 lg:p-12"
                    >
                        <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">

                            <div className="max-w-2xl border-l-4 border-[#f5bd24] pl-5">
                                <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#f5bd24]">
                                    Megha Systems
                                </span>

                                <h3 className="mt-3 text-2xl font-black leading-tight text-white sm:text-3xl">
                                    Let's Build Your Next Washroom.
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-white/65">
                                    From premium toilet cubicles to customized
                                    urinal partitions and kids washroom solutions,
                                    we help you create functional and modern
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

                </div>
            </section>

            {/* =====================================================
          BENEFITS
      ====================================================== */}
            <section className="relative overflow-hidden bg-[#10243f] py-14 text-white sm:py-10">
                <div className="absolute -right-40 top-0 h-[400px] w-[400px] rounded-full bg-[#f5bd24]/10 
        blur-[100px]" />

                <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <div className="max-w-2xl">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5bd24]">
                            Why Partitions Matter
                        </span>

                        <h2 className="mt-4 text-3xl font-black sm:text-4xl">
                            Benefits of Installing Toilet Cubicle Partitions
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-white/65 sm:text-base">
                            A properly designed toilet cubicle partition system
                            improves restroom functionality and provides a
                            better experience for users.
                        </p>
                    </div>

                    <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                        {benefits.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeUp}
                                    transition={{ duration: 0.5, delay: index * 0.06 }}
                                    className="group rounded-xl border border-white/10 bg-white/[0.05] p-3 sm:p-7 transition-all hover:border-[#f5bd24]/60 hover:bg-white/[0.09]"                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5bd24] text-[#10243f] transition-transform group-hover:-translate-y-1">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-4 sm:mt-6 text-sm sm:text-lg font-extrabold leading-snug text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-6 sm:leading-7 text-white/60">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
          CUSTOMIZATION
      ====================================================== */}

            <section
                className="relative overflow-hidden bg-[#f3f6fa] py-14 sm:py-10"
                id="customization"
            >
                {/* Decorative background */}
                <div className="absolute -right-32 top-0 h-[450px] w-[450px] rounded-full border-[55px] border-[#e8edf5] opacity-70" />

                <div className="absolute left-0 top-0 h-2 w-64 bg-[#f5bd24]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10">

                    {/* LEFT IMAGE */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative"
                    >
                        {/* Yellow decorative shape */}
                        <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[35px] bg-[#f5bd24]" />

                        <div className="absolute -bottom-5 -right-5 h-40 w-40 rounded-br-[35px] bg-[#10243f]" />

                        <div className="relative z-10 overflow-hidden rounded-[28px] border-[6px] border-white shadow-xl">

                            <div className="relative h-[400px] sm:h-[520px]">

                                <Image
                                    src="/4.png"
                                    alt={`Customized toilet cubicle partition designs in ${city}`}
                                    fill
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="object-cover transition-transform duration-700 hover:scale-105"
                                />

                                {/* Image overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#081a36]/90 via-[#10243f]/10 to-transparent" />

                                {/* Material badge */}
                                <div className="absolute left-5 top-5 rounded-xl border border-white/40 bg-white px-5 py-3 shadow-lg sm:left-7 sm:top-7">
                                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-gray-500">
                                        Design
                                    </span>
                                    <span className="mt-1 block text-lg font-black text-[#10243f]">
                                        CUSTOM
                                    </span>
                                    <div className="mt-1 h-1 w-10 bg-[#f5bd24]" />
                                </div>

                                {/* Bottom image content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                                    <div className="flex items-end justify-between gap-4">

                                        <div>
                                            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#f5bd24]">
                                                Made for Your Project
                                            </p>

                                            <h3 className="mt-3 max-w-md text-2xl font-black leading-tight text-white sm:text-3xl">
                                                Custom Dimensions. Flexible Configurations.
                                            </h3>
                                        </div>

                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f5bd24] text-[#10243f] shadow-lg">
                                            <ArrowUpRight size={23} />
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Small bottom accent */}
                        <div className="absolute -bottom-8 left-10 right-10 z-0 h-5 rounded-full bg-[#10243f]/10 blur-md" />
                    </motion.div>

                    {/* RIGHT CONTENT */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative z-10"
                    >

                        {/* Section label */}
                        <div className="inline-flex items-center gap-3 rounded-full border
       border-[#10243f]/15 bg-white px-4 py-2">
                            <span className="h-2 w-2 rounded-full bg-[#f5bd24]" />
                            <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#10243f]">
                                Tailored Partition Designs
                            </span>
                        </div>

                        {/* Heading */}
                        <h2 className="mt-6 text-3xl font-black leading-[1.15] text-[#10243f] sm:text-4xl lg:text-[32px]">
                            Customized Toilet Cubicle Partition Designs
                        </h2>

                        <div className="mt-6 h-1.5 w-24 rounded-full bg-[#f5bd24]" />

                        {/* Description */}
                        <div className="mt-7 space-y-5">
                            <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                Every commercial and institutional washroom has
                                different space and installation requirements.
                                Megha Systems provides customized toilet cubicle
                                partition solutions according to project specifications.
                            </p>

                            <p className="text-sm leading-8 text-gray-600 sm:text-base">
                                We work with architects, interior designers, builders,
                                contractors and project management companies to
                                understand their requirements and deliver suitable
                                toilet partition solutions.
                            </p>
                        </div>

                        {/* Customization options */}
                        <div className="mt-8">



                         <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                                {customizations.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className="group flex items-center gap-3 rounded-xl border border-[#e1e7ef] bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-[#f5bd24] hover:shadow-md"
                                        >
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eaf0f8] text-[#10243f] transition-colors group-hover:bg-[#f5bd24]">
                                                <Icon size={20} />
                                            </div>

                                            <span className="text-xs font-bold leading-5 text-[#10243f] sm:text-sm">
                                                {item.title}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>



                    </motion.div>
                </div>
            </section>

            {/* =====================================================
          WHY MEGHA SYSTEMS
      ====================================================== */}
            <section className="bg-[#f4f6f8] py-14 sm:py-10">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <div className="mx-auto max-w-3xl text-center">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b68b00]">
                            The Megha Systems Advantage
                        </span>

                        <h2 className="mt-4 text-3xl font-black text-[#10243f] sm:text-4xl">
                            Why Choose Megha Systems for Toilet Cubicle Partitions?
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-gray-600">
                            Choosing the right toilet cubicle partition supplier
                            is important for the quality, appearance and
                            long-term performance of your washroom.
                        </p>
                    </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
                        {reasons.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <motion.div
                                    key={item.title}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true }}
                                    variants={fadeUp}
                                    transition={{ duration: 0.5, delay: index * 0.06 }}
className="rounded-xl border border-gray-200 bg-white p-3 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"                                >
                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#10243f] text-[#f5bd24]">
                                        <Icon size={23} />
                                    </div>

                                    <h3 className="mt-5 text-lg font-extrabold text-[#10243f]">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {item.desc}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
          LOCAL COVERAGE
      ====================================================== */}
            <section className="bg-white py-16 sm:py-20">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10">

                    <div>
                        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[#10243f] text-[#f5bd24]">
                            <MapPin size={27} />
                        </div>

                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b68b00]">
                            Our Service Coverage
                        </span>

                        <h2 className="mt-4 text-3xl font-black leading-tight text-[#10243f] sm:text-4xl">
                            Toilet Cubicle Partition Solutions Across {city}
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-gray-600">
                            Megha Systems offers toilet cubicle partition
                            solutions for commercial and institutional projects
                            across {city} and surrounding areas.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-gray-600">
                            Whether you are planning a new commercial building,
                            renovating an office washroom or developing an
                            institutional facility, Megha Systems can help you
                            find a suitable toilet cubicle partition solution.
                        </p>
                    </div>

                    <div className="rounded-2xl bg-[#f4f6f8] p-6 sm:p-9">
                        <h3 className="text-xl font-extrabold text-[#10243f]">
                            Areas We Cater To
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Commercial and institutional project requirements.
                        </p>

                        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {localities.map((area) => (
                                <div
                                    key={area}
                                    className="flex items-start gap-2 rounded-lg border border-gray-200 bg-white px-3 py-3"
                                >
                                    <MapPin
                                        size={14}
                                        className="mt-0.5 shrink-0 text-[#b68b00]"
                                    />
                                    <span className="text-xs font-semibold leading-5 text-[#10243f]">
                                        {area}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <BuyNowBanner />

            {/* =====================================================
          QUOTATION CTA
      ====================================================== */}
            <section className="bg-[#10243f] py-16 sm:py-20" id="quote">
                <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#193553] p-7 sm:p-12 lg:p-16">

                        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#f5bd24]/10 blur-[80px]" />

                        <div className="relative grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

                            <div>
                                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#f5bd24]">
                                    Start Your Project
                                </span>

                                <h2 className="mt-4 max-w-2xl text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
                                    Get a Quote for Toilet Cubicle Partitions in {city}
                                </h2>

                                <p className="mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
                                    Are you planning to install toilet cubicle
                                    partitions for your commercial or institutional
                                    project? Connect with Megha Systems for
                                    customized partition solutions.
                                </p>

                                <p className="mt-3 max-w-2xl text-sm leading-8 text-white/60">
                                    Share your project location, required quantity,
                                    dimensions and material specifications to receive
                                    a suitable quotation.
                                </p>

                                <div className="mt-8 flex flex-wrap gap-3">
                                    {[
                                        "Bulk Requirements",
                                        "HPL Partitions",
                                        "Customized Solutions",
                                    ].map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white/80"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-xl bg-white p-7 sm:p-9">
                                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#f5bd24] text-[#10243f]">
                                    <MessageCircle size={23} />
                                </div>

                                <h3 className="mt-5 text-2xl font-black text-[#10243f]">
                                    Let's Discuss Your Project
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-500">
                                    Connect with Megha Systems for project-based
                                    requirements, customized designs and bulk
                                    toilet cubicle partitions.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => setIsQuoteOpen(true)}
                                    className="mt-7 flex w-full items-center justify-center gap-3 rounded-lg bg-[#10243f] px-5 py-4 text-sm font-extrabold text-white transition hover:bg-[#f5bd24] hover:text-[#10243f]"
                                >
                                    Contact Megha Systems
                                    <ArrowUpRight size={18} />
                                </button>

                                <p className="mt-4 text-center text-xs text-gray-400">
                                    Commercial & Institutional Projects
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* =====================================================
          FAQ
      ====================================================== */}
            <section className="bg-[#f5f7f9] py-16 sm:py-20" id="faq">
                <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:px-10">

                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b68b00]">
                            Frequently Asked Questions
                        </span>

                        <h2 className="mt-4 text-3xl font-black leading-tight text-[#10243f] sm:text-4xl">
                            Everything You Need to Know About Toilet Cubicle Partitions
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-gray-600">
                            Find answers to common questions about partition
                            materials, customization, applications and pricing
                            for commercial washroom projects in {city}.
                        </p>

                        <div className="mt-8 rounded-xl bg-[#10243f] p-6 text-white">
                            <Headphones className="text-[#f5bd24]" size={27} />
                            <h3 className="mt-4 text-lg font-extrabold">
                                Need More Information?
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-white/65">
                                Contact Megha Systems to discuss your specific
                                partition requirements.
                            </p>
                            <button
                                type="button"
                                onClick={() => setIsQuoteOpen(true)}
                                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#f5bd24]"
                            >
                                Get Project Assistance
                                <ArrowUpRight size={17} />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {faqs.map((item, index) => (
                            <details
                                key={item.q}
                                className="group rounded-xl border border-gray-200 bg-white"
                                open={index === 0}
                            >
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                                    <span className="text-sm font-extrabold leading-6 text-[#10243f] sm:text-base">
                                        {index + 1}. {item.q}
                                    </span>

                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#10243f] text-white transition-transform group-open:rotate-180">
                                        <ChevronDown size={17} />
                                    </span>
                                </summary>

                                <div className="border-t border-gray-100 px-5 pb-6 pt-4 sm:px-6">
                                    <p className="text-sm leading-8 text-gray-600">
                                        {item.a.replace("the city", city)}
                                    </p>
                                </div>
                            </details>
                        ))}
                    </div>
                </div>
            </section>



            <ContactSection />
            <PopupForm
                isOpen={isQuoteOpen}
                onClose={() => setIsQuoteOpen(false)}
            />

        </main>
    );
}
