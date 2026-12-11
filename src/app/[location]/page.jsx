import React from "react";
import { redirect } from "next/navigation";

import ToiletCubicle from "./ToiletCubicle";
import RestRoom from "./RestRoom";
import Commercial from "./Commercial";
import ToiletCubiclePartition from "./ToiletCubiclesPartition";
import { canonicalUrl } from "@/lib/seo";

// ============================================================
// ALLOWED CITIES
// ============================================================

const cities = [
  "Delhi",
  "New Delhi",
  "Gurugram",
  "Faridabad",
  "Noida",
  "Greater Noida",
  "Ghaziabad",
  "Sonipat",
  "Bahadurgarh",
  "Panipat",
  "Rohtak",
  "Rewari",
  "Hapur",
  "Meerut",
  "Baghpat",
  "Bulandshahr",
  "Muzaffarnagar",
  "Shamli",
  "Palwal",
  "Jhajjar",
  "Karnal",
  "Hisar",
  "Ambala",
  "Kurukshetra",
  "Yamunanagar",
  "Panchkula",
  "Sirsa",
  "Bhiwani",
  "Jind",
  "Kaithal",
  "Fatehabad",
  "Narnaul",
  "Mahendragarh",
  "Charkhi Dadri",
  "Nuh",
  "Dharuhera",
  "Bawal",
  "Hansi",
  "Tohana",
  "Narwana",

  // Uttar Pradesh
  "Agra",
  "Mathura",
  "Aligarh",
  "Lucknow",
  "Kanpur",
  "Bareilly",
  "Moradabad",
  "Saharanpur",
  "Firozabad",
  "Ayodhya",
  "Prayagraj",
  "Varanasi",
  "Gorakhpur",
  "Jhansi",
  "Rampur",
  "Rae Bareli",
  "Unnao",
  "Etawah",
  "Mainpuri",
  "Shahjahanpur",
  "Sitapur",
  "Lakhimpur",
  "Farrukhabad",
  "Sultanpur",
  "Mirzapur",
  "Ghazipur",
  "Jaunpur",

  // Rajasthan
  "Jaipur",
  "Alwar",
  "Bhiwadi",
  "Bharatpur",
  "Neemrana",
  "Kota",
  "Ajmer",
  "Jodhpur",
  "Udaipur",
  "Bikaner",
  "Sikar",
  "Bhilwara",
  "Sri Ganganagar",
  "Hanumangarh",
  "Chittorgarh",

  // Madhya Pradesh
  "Gwalior",
  "Morena",
  "Shivpuri",
  "Guna",
  "Bhopal",
  "Indore",
  "Ujjain",
  "Jabalpur",
  "Sagar",
  "Ratlam",
  "Dewas",
  "Rewa",
  "Satna",
  "Vidisha",
  "Mandsaur",
];

// ============================================================
// GET CITY + PAGE TYPE
// ============================================================

function getPageData(location) {
  const slug = location?.toLowerCase().trim();

  let citySlug = "";
  let type = "";

  if (slug.startsWith("toilet-cubicle-in-")) {
    citySlug = slug.replace("toilet-cubicle-in-", "");
    type = "toilet";
  } else if (slug.startsWith("restroom-cubicle-in-")) {
    citySlug = slug.replace("restroom-cubicle-in-", "");
    type = "restroom";
  } else if (slug.startsWith("commercial-toilet-cubicle-manufacturer-in-")) {
    citySlug = slug.replace("commercial-toilet-cubicle-manufacturer-in-", "");
    type = "commercial";
  } else if (slug.startsWith("toilet-cubicle-partition-in-")) {
    citySlug = slug.replace("toilet-cubicle-partition-in-", "");
    type = "partition";
  } else {
    return null;
  }

  const city = citySlug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const actualCity = cities.find(
    (allowedCity) => allowedCity.toLowerCase() === city.toLowerCase(),
  );

  if (!actualCity) {
    return null;
  }

  return {
    city: actualCity,
    type,
  };
}
// ============================================================
// DYNAMIC SEO METADATA
// ============================================================

export async function generateMetadata({ params }) {
  const { location } = await params;

  const pageData = getPageData(location);

  if (!pageData) {
    return {
      title: "Page Not Found | Megha Systems",
      description: "The requested page could not be found on Megha Systems.",
    };
  }

  const { city, type } = pageData;
  const canonical = canonicalUrl(`/${encodeURIComponent(location)}`);

  if (type === "toilet") {
    return {
      alternates: { canonical },
      title: `Toilet Cubicle in ${city} | Toilet Partition Price`,
      description: `Find durable toilet cubicles in ${city} from Megha Systems. Explore HPL toilet cubicles and partitions with custom designs, quality materials, installation, and competitive pricing.`,
    };
  }

  if (type === "restroom") {
    return {
      alternates: { canonical },
      title: `Restroom Cubicle in ${city} | Restroom Partition Price`,
      description: `Looking for a restroom cubicle in ${city}? Megha Systems offers durable HPL restroom cubicles and partitions with custom designs, professional installation, and competitive pricing.`,
    };
  }

  if (type === "commercial") {
    return {
      alternates: { canonical },
      title: `Commercial Toilet Cubicle Manufacturer in ${city} | Megha Systems`,
      description: `Looking for commercial toilet cubicles in ${city}? Megha Systems offers customized HPL toilet cubicles and durable restroom partition solutions for commercial projects.`,
    };
  }

  if (type === "partition") {
    return {
      alternates: { canonical },
      title: `Toilet Cubicle Partition in  ${city} |Megha Systems`,
      description: `Get durable toilet cubicle partitions in ${city} from Megha Systems. Explore customized HPL and HDF partition solutions for commercial and institutional washrooms.`,
    };
  }
}

// ============================================================
// PAGE
// ============================================================

export default async function Page({ params }) {
  const { location } = await params;

  const pageData = getPageData(location);

  if (!pageData) {
    redirect("/");
  }

  const { city, type } = pageData;

  if (type === "toilet") {
    return <ToiletCubicle city={city} />;
  }

  if (type === "restroom") {
    return <RestRoom city={city} />;
  }

  if (type === "commercial") {
    return <Commercial city={city} />;
  }

  if (type === "partition") {
    return <ToiletCubiclePartition city={city} />;
  }

  return <RestRoom city={city} />;
}
