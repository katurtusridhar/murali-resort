import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import MuraliLoader from "@/components/ui/MuraliLoader";
import { siteConfig } from "@/config/site";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.meta.title,
    template: "%s | Murali Resort, Vijayawada",
  },
  description: siteConfig.meta.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.legalName,
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [
      {
        url: "/images/hero-aerial-1.webp",
        width: 1672,
        height: 941,
        alt: "Murali Resort & Convention Center amid green fields in Poranki, Vijayawada",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: siteConfig.legalName,
    description: siteConfig.meta.description,
    url: siteConfig.url,
    telephone: [siteConfig.phones.primary, siteConfig.phones.secondary],
    ...(siteConfig.email ? { email: siteConfig.email } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.street}, ${siteConfig.address.landmark}`,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.coordinates.lat,
      longitude: siteConfig.coordinates.lng,
    },
    image: `${siteConfig.url}/images/hero-aerial-1.webp`,
    hasMap: siteConfig.mapsLink,
  };

  return (
    <html lang="en">
      <body
        className={`${jakarta.variable} ${cormorant.variable} font-sans antialiased bg-[#F7F3EB] text-[#14171A] overflow-x-clip w-full max-w-full relative`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <MuraliLoader />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
