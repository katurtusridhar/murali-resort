import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { venueSpaces } from "@/config/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Venue Spaces — Convention Hall, Glass Hall, Lawns & Suites",
  description:
    "Explore Murali Resort's six signature venue spaces in Poranki, Vijayawada: Grand Convention Hall, Panoramic Glass Boutique Hall, Open-Air Lawn, Traditional Dining Wing, Grand Foyer, and On-Site Guest Suites.",
  alternates: {
    canonical: "/venues",
  },
};

export default function VenuesPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <header className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 bg-[#081E18] text-[#F7F3EB] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#D8BF8A] uppercase tracking-[0.24em] text-xs font-semibold block mb-4">
            Architectural Spaces
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.06] mb-6">
            Six Distinct Venues for Unforgettable Gatherings
          </h1>
          <p className="text-[#F7F3EB]/80 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Walk through every indoor hall, sunlit glass wing, open-air lawn, dining pavilion, and private guest suite at Murali Resort, Vijayawada.
          </p>
        </div>
      </header>

      {/* Quick Anchor Bar */}
      <div className="bg-[#EFE9DC] border-b border-[#D8BF8A]/35 py-4 px-4 sm:px-6 overflow-x-auto hide-scrollbar">
        <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center gap-2 sm:gap-3 min-w-max">
          {venueSpaces.map((venue) => (
            <a
              key={venue.id}
              href={`#${venue.id}`}
              className="px-4 py-2 rounded-full text-xs font-semibold text-[#081E18] bg-white/80 hover:bg-[#081E18] hover:text-[#F7F3EB] border border-[#D8BF8A]/40 transition-colors whitespace-nowrap min-h-[40px] inline-flex items-center"
            >
              {venue.name.replace(" & Banquet", "")}
            </a>
          ))}
        </div>
      </div>

      {/* Editorial Alternating Venue Storytelling */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">
          {venueSpaces.map((venue, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={venue.id}
                id={venue.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <Reveal className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border border-[#D8BF8A]/35 bg-stone-200">
                    <Image
                      src={venue.heroImage}
                      alt={venue.name}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {venue.gallery.length > 1 && (
                    <div className="grid grid-cols-3 gap-3 mt-3">
                      {venue.gallery.slice(1, 4).map((thumb, tIdx) => (
                        <div
                          key={thumb}
                          className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#D8BF8A]/30 bg-stone-200"
                        >
                          <Image
                            src={thumb}
                            alt={`${venue.name} view ${tIdx + 2}`}
                            fill
                            sizes="(max-width: 1024px) 33vw, 18vw"
                            className="object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </Reveal>

                <Reveal className={`lg:col-span-6 flex flex-col items-start ${isReversed ? "lg:order-1" : ""}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#734D1B]">
                      0{idx + 1} · {venue.subtitle}
                    </span>
                  </div>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] mb-3 leading-[1.12]">
                    {venue.name}
                  </h2>

                  <div className="inline-block px-3.5 py-1 rounded-full bg-[#EFE9DC] border border-[#D8BF8A]/45 text-xs font-semibold text-[#081E18] uppercase tracking-wider mb-5">
                    {venue.capacityLabel}
                  </div>

                  <p className="text-[#4E565D] text-base sm:text-lg font-light leading-relaxed mb-6">
                    {venue.description}
                  </p>

                  <div className="w-full mb-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#734D1B] mb-3">
                      Key Venue Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {venue.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-3 text-sm text-[#14171A]">
                          <span className="w-5 h-5 rounded-full bg-[#081E18]/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} className="text-[#081E18]" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-7">
                    {venue.idealFor.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-white border border-stone-200 text-xs text-[#4E565D]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact" className="btn-primary-dark group">
                    <span>Enquire About {venue.name.split(" ")[0]} Space</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CTABanner
        title="Schedule a Private Venue Walk-Through"
        subtitle="Walk our convention halls, glass boutique hall, and manicured lawn in person with our Vijayawada hospitality team."
        buttonText="Arrange a Site Visit"
        buttonHref="/contact?type=tour"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
