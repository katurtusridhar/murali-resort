import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Facilities from "@/components/sections/Facilities";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Facilities & Amenities — Halls, Dining, Suites & Parking",
  description:
    "Explore Murali Resort's verified facilities in Vijayawada: pillarless convention hall, panoramic glass boutique hall, manicured lawns, traditional dining wing, on-site guest suites, parking, and power backup.",
  alternates: {
    canonical: "/facilities",
  },
};

export default function FacilitiesPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <header className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 flex flex-col items-center text-center bg-[#081E18] text-[#F7F3EB]">
        <span className="text-[#D8BF8A] uppercase tracking-[0.24em] text-xs font-semibold mb-4">
          Resort Infrastructure
        </span>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif mb-6 max-w-4xl leading-[1.06]">
          Facilities &amp; Amenities
        </h1>
        <p className="text-[#F7F3EB]/80 text-base sm:text-lg md:text-xl max-w-2xl font-light leading-relaxed">
          Thoughtfully engineered spaces, dining wings, private suites, and hospitality logistics under one roof.
        </p>
      </header>

      <Facilities />

      <CTABanner
        title="See Our Spaces in Person"
        subtitle="Schedule a guided tour of Murali Resort's halls, dining wing, lawn, and guest suites with our team."
        buttonText="Book a Venue Tour"
        buttonHref="/contact?type=tour"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
