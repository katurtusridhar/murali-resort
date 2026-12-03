"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Building2, Sparkles, Trees, UtensilsCrossed, BedDouble, Check, ArrowRight, ArrowUpRight } from "lucide-react";
import { venueSpaces } from "@/config/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

const spaceIconMap: Record<string, typeof Building2> = {
  "grand-convention-hall": Building2,
  "panoramic-glass-hall": Sparkles,
  "manicured-event-lawn": Trees,
  "traditional-dining-hall": UtensilsCrossed,
  "luxury-guest-suites": BedDouble,
};

const featuredSpaces = venueSpaces.filter((v) => v.id !== "grand-foyer-lounge");

export default function HomeSpacesSection() {
  const [activeId, setActiveId] = useState<string>(featuredSpaces[0].id);
  const current = featuredSpaces.find((s) => s.id === activeId) || featuredSpaces[0];

  return (
    <section id="spaces" className="bg-[#F7F3EB] py-20 sm:py-28 md:py-32 text-[#14171A] relative z-20 scroll-mt-24 sm:scroll-mt-28">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#734D1B]" />
              <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold">
                Curated Venue Spaces
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] tracking-tight leading-[1.12] mb-3">
              Distinct Environments Under One Roof.
            </h2>
            <p className="text-[#4E565D] text-base sm:text-lg font-light leading-relaxed">
              Move seamlessly from our pillarless convention hall and panoramic glass wing to starlit lawns, traditional dining, and private guest suites.
            </p>
          </div>

          <Link href="/venues" className="btn-outline-dark shrink-0 self-start md:self-end">
            <span>View All 6 Venues</span>
            <ArrowUpRight size={14} />
          </Link>
        </Reveal>

        {/* Accessible Tablist */}
        <div className="w-full overflow-x-auto pb-2 mb-8 sm:mb-10 hide-scrollbar">
          <div
            role="tablist"
            aria-label="Murali Resort Venue Spaces"
            className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 bg-[#EFE9DC] rounded-full border border-[#D8BF8A]/35 min-w-max"
          >
            {featuredSpaces.map((space) => {
              const Icon = spaceIconMap[space.id] || Building2;
              const isActive = space.id === activeId;
              return (
                <button
                  key={space.id}
                  type="button"
                  role="tab"
                  id={`tab-${space.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${space.id}`}
                  onClick={() => setActiveId(space.id)}
                  className={`btn-pill ${isActive ? "btn-pill-active" : "btn-pill-inactive"}`}
                >
                  <Icon size={14} className={isActive ? "text-[#D8BF8A]" : "text-[#734D1B]"} />
                  <span>{space.name.replace(" & Banquet", "")}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Venue Card */}
        <div
          role="tabpanel"
          id={`panel-${current.id}`}
          aria-labelledby={`tab-${current.id}`}
          className="bg-white rounded-3xl p-5 sm:p-8 lg:p-12 border border-[#D8BF8A]/35 shadow-[0_24px_60px_-20px_rgba(8,30,24,0.12)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col items-start">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#734D1B] mb-2">
                {current.subtitle}
              </span>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-[#081E18] mb-3">
                {current.name}
              </h3>

              <div className="inline-block px-3.5 py-1 bg-[#F7F3EB] border border-[#D8BF8A]/40 rounded-full text-xs font-semibold text-[#081E18] tracking-wide uppercase mb-5">
                {current.capacityLabel}
              </div>

              <p className="text-[#4E565D] text-sm sm:text-base font-light leading-relaxed mb-6">
                {current.description}
              </p>

              <ul className="space-y-2.5 mb-8 w-full">
                {current.features.slice(0, 4).map((feat) => (
                  <li key={feat} className="flex items-center gap-3 text-xs sm:text-sm text-[#14171A]">
                    <span className="w-5 h-5 rounded-full bg-[#081E18]/10 flex items-center justify-center shrink-0">
                      <Check size={12} className="text-[#081E18]" />
                    </span>
                    <span className="font-medium">{feat}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <Link href="/contact" className="btn-primary-dark w-full sm:w-auto group">
                  <span>Enquire About This Space</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href={`/venues#${current.id}`} className="btn-outline-dark w-full sm:w-auto">
                  Full Details
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-stone-200 bg-stone-100">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
