import React from "react";
import ProjectDetail from "./Product";
import { shoppingProducts } from "../../../shopping.js";
import { canonicalUrl } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { productName } = await params;
  console.log(productName);
  console.log(shoppingProducts);

  const project = shoppingProducts.find(
    (product) => product.slug === productName,
  );
  const canonical = canonicalUrl(
    `/shopping/${encodeURIComponent(productName)}`,
  );

  if (!project) {
    return {
      alternates: { canonical },
      title: "Product Not Found",
      description: "The requested product could not be found.",
    };
  }

  return {
    alternates: { canonical },
    title: project.metaTitle || project.name,
    description:
      project.metaDescription ||
      project.shortDescription ||
      `Explore ${project.name} from our premium restroom partition collection.`,

    openGraph: {
      title: project.metaTitle || project.name,
      description:
        project.metaDescription ||
        project.shortDescription ||
        `Explore ${project.name} from our premium restroom partition collection.`,
      images: project.image
        ? [
            {
              url: project.image,
              alt: project.name,
            },
          ]
        : [],
    },
  };
}

export default function Page() {
  return <ProjectDetail />;
}
