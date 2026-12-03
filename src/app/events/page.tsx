import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { eventCategories } from "@/config/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Events & Celebrations — Weddings, Receptions & Corporate Summits",
  description:
    "Discover weddings, muhurtham ceremonies, evening receptions, sangeet nights, corporate conventions, and social milestones hosted at Murali Resort, Vijayawada.",
  alternates: {
    canonical: "/events",
  },
};

export default function EventsPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <header className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 bg-[#081E18] text-[#F7F3EB] text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#D8BF8A] uppercase tracking-[0.24em] text-xs font-semibold block mb-4">
            Possibilities &amp; Occasions
          </span>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif leading-[1.06] mb-6">
            Designed Around Your Celebration
          </h1>
          <p className="text-[#F7F3EB]/80 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed">
            Whether a sacred morning muhurtham, an evening lawn reception, or a regional corporate convention, each wing of Murali Resort adapts effortlessly.
          </p>
        </div>
      </header>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-20 sm:space-y-28">
          {eventCategories.map((cat, idx) => {
            const isReversed = idx % 2 === 1;
            const enquiryType =
              cat.id === "weddings-muhurtham"
                ? "wedding"
                : cat.id === "receptions-sangeet"
                ? "reception"
                : cat.id === "corporate-conventions"
                ? "corporate"
                : "social";

            return (
              <article
                key={cat.id}
                id={cat.id}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <Reveal className={`lg:col-span-6 ${isReversed ? "lg:order-2" : ""}`}>
                  <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-xl border border-[#D8BF8A]/35 bg-stone-200">
                    <Image
                      src={cat.coverImage}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>

                <Reveal className={`lg:col-span-6 flex flex-col items-start ${isReversed ? "lg:order-1" : ""}`}>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#734D1B] mb-3">
                    0{idx + 1} · {cat.subtitle}
                  </span>

                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] mb-4 leading-[1.12]">
                    {cat.title}
                  </h2>

                  <p className="text-[#4E565D] text-base sm:text-lg font-light leading-relaxed mb-6">
                    {cat.description}
                  </p>

                  <div className="w-full mb-6">
                    <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#734D1B] mb-3">
                      Event Highlights
                    </h3>
                    <ul className="space-y-2.5">
                      {cat.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm text-[#14171A]">
                          <span className="w-5 h-5 rounded-full bg-[#081E18]/10 flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={12} className="text-[#081E18]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="w-full mb-7 pt-4 border-t border-stone-200">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#4E565D] block mb-2">
                      Recommended Spaces:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {cat.suitableVenues.map((sv) => (
                        <Link
                          key={sv}
                          href="/venues"
                          className="px-3 py-1 rounded-full bg-[#EFE9DC] border border-[#D8BF8A]/45 text-xs font-medium text-[#081E18] hover:bg-[#081E18] hover:text-white transition-colors"
                        >
                          {sv}
                        </Link>
                      ))}
                    </div>
                  </div>

                  <Link href={`/contact?type=${enquiryType}`} className="btn-primary-dark group">
                    <span>Enquire for {cat.title.split("&")[0].trim()}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CTABanner
        title="Ready to Reserve Your Dates?"
        subtitle="Share your event schedule and approximate guest count with our team to check availability."
        buttonText="Enquire Now"
        buttonHref="/contact"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
