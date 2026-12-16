"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import FooterSection from "./Footer/page";
import Navbar from "./Navabar/page";
import CatalogDownload from "@/components/CatalogDownload";

export default function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const showSiteChrome = pathname !== "/inquiry";

  let universal=true;

  return (
    <>
      {showSiteChrome && <Navbar />}
      {children}
      {showSiteChrome && <FooterSection />}
       {showSiteChrome &&<div className="sticky bottom-3 w-fit z-[9999] left-5">
        <CatalogDownload universal={universal}/>
        </div>
        }
    </>
  );
}
