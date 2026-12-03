import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Gallery from "@/components/sections/Gallery";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Photo & Video Gallery — Spaces, Weddings & Celebrations",
  description:
    "Browse authentic photography and showcase films from Murali Resort in Vijayawada: Grand Convention Hall, Panoramic Glass Hall, open-air lawn, weddings, and corporate conventions.",
  alternates: {
    canonical: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <main className="relative min-h-screen bg-[#081E18] text-[#F7F3EB]">
      <Navbar />

      <header className="w-full pt-28 sm:pt-36 md:pt-44 pb-8 sm:pb-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 bg-[#081E18]">
        <span className="text-[#D8BF8A] uppercase tracking-[0.25em] text-xs font-semibold mb-4">
          Editorial Gallery
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif text-[#F7F3EB] mb-4 leading-tight">
          Visual Journey
        </h1>
        <p className="text-[#F7F3EB]/80 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          Authentic spaces and celebrations photographed at Murali Resort in Poranki, Vijayawada.
        </p>
      </header>

      <Gallery />

      <CTABanner
        title="Picture Your Event Here"
        subtitle="Connect with our team to check availability or schedule a guided walkthrough of our halls and lawns."
        buttonText="Get in Touch"
        buttonHref="/contact"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
