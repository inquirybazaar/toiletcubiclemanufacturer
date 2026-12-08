
import type { Metadata } from "next";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://toiletcubiclemanufacturer.com"),

  title:
    "Megha Systems | Toilet Cubicle Partition & Restroom Partition in India",

  description:
    "Explore premium toilet cubicles and washroom partitions by Megha Systems, including standard, luxury, kids, urinal, wall-hung, and customized systems.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title:
      "Megha Systems | Toilet Cubicle Partition & Restroom Partition in India",
    description:
      "Explore premium toilet cubicles and customized washroom partition solutions by Megha Systems.",
    url: "https://toiletcubiclemanufacturer.com/",
    siteName: "Megha Systems",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://toiletcubiclemanufacturer.com/#organization",
      name: "Megha Systems",
      url: "https://toiletcubiclemanufacturer.com/",
    },
    {
      "@type": "WebSite",
      "@id": "https://toiletcubiclemanufacturer.com/#website",
      url: "https://toiletcubiclemanufacturer.com/",
      name: "Megha Systems",
      publisher: {
        "@id": "https://toiletcubiclemanufacturer.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakartaSans.variable} h-full antialiased`}>
      <head>
        <meta
          name="google-site-verification"
          content="bXEnBddglPIVddzJa8y7GaOldMccSPBnInJwbCGg-tY"
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="min-h-full relative flex flex-col">
        <SiteChrome>{children}</SiteChrome>

        {/* Google Tag Manager */}
        <Script
          id="google-tag-manager"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-TX2VFRKX"
          strategy="lazyOnload"
        />

        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="lazyOnload">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){
                (c[a].q=c[a].q||[]).push(arguments);
              };
              t=l.createElement(r);
              t.async=1;
              t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];
              y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "ylmkevm6z3");
          `}
        </Script>
      </body>
    </html>
  );
}
