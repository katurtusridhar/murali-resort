import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArrivalHero from "@/components/home/ArrivalHero";
import DoorRevealSection from "@/components/home/DoorRevealSection";
import HomeSpacesSection from "@/components/home/HomeSpacesSection";
import HomeCelebrationsSection from "@/components/home/HomeCelebrationsSection";
import HomeGalleryFilmSection from "@/components/home/HomeGalleryFilmSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import LocationSection from "@/components/home/LocationSection";
import CTABanner from "@/components/sections/CTABanner";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.meta.title,
  description: siteConfig.meta.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main className="relative w-full max-w-full overflow-x-clip min-h-screen bg-[#F7F3EB] text-[#14171A] selection:bg-[#D8BF8A]/35">
      <Navbar transparentOverHero={true} />
      <ArrivalHero />
      <DoorRevealSection />
      <HomeSpacesSection />
      <HomeCelebrationsSection />
      <HomeGalleryFilmSection />
      <ReviewsSection />
      <LocationSection />
      <CTABanner
        title="Plan Your Event at Murali Resort."
        subtitle="Connect with our hospitality team in Vijayawada to check open dates, arrange a guided venue walk-through, and discuss bespoke setups."
        buttonText="Send Enquiry"
        buttonHref="/contact"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
