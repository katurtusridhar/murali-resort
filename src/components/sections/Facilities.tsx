"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, useInView } from "motion/react";
import { Building2, Sparkles, Trees, UtensilsCrossed, BedDouble, ShieldCheck } from "lucide-react";
import { resortFacilities } from "@/config/site";

const iconMap: Record<string, typeof Building2> = {
  convention: Building2,
  "glass-hall": Sparkles,
  outdoors: Trees,
  culinary: UtensilsCrossed,
  suites: BedDouble,
  logistics: ShieldCheck,
};

function DesktopFacilityImageItem({
  facility,
  setActiveId,
}: {
  facility: (typeof resortFacilities)[0];
  setActiveId: (id: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.45, margin: "0px 0px -10% 0px" });

  useEffect(() => {
    if (isInView) setActiveId(facility.id);
  }, [isInView, facility.id, setActiveId]);

  return (
    <div ref={ref} className="w-full flex items-center justify-center py-16 lg:py-24">
      <div className="relative z-20 w-full max-w-md xl:max-w-xl aspect-square rounded-3xl overflow-hidden shadow-xl border border-[#D8BF8A]/35 bg-stone-200">
        <Image
          src={facility.image}
          alt={facility.title}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

export default function Facilities() {
  const [activeId, setActiveId] = useState(resortFacilities[0].id);

  return (
    <section className="bg-[#F7F3EB] relative z-20 w-full py-14 sm:py-20 pb-20 sm:pb-28">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-6xl relative">
        {/* Mobile & Tablet (< 1024px) */}
        <div className="lg:hidden flex flex-col gap-8 sm:gap-10">
          {resortFacilities.map((fac) => {
            const Icon = iconMap[fac.id] || Building2;
            return (
              <article
                key={`mobile-${fac.id}`}
                className="bg-white rounded-3xl border border-[#D8BF8A]/35 shadow-sm overflow-hidden"
              >
                <div className="relative w-full aspect-[16/10] bg-stone-100 overflow-hidden">
                  <Image
                    src={fac.image}
                    alt={fac.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 90vw"
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 w-11 h-11 rounded-full bg-[#081E18]/90 backdrop-blur-md shadow-md flex items-center justify-center border border-[#D8BF8A]/40">
                    <Icon size={20} className="text-[#D8BF8A]" strokeWidth={1.6} />
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl sm:text-3xl font-serif text-[#081E18] mb-3">
                    {fac.title}
                  </h2>
                  <p className="text-[#4E565D] text-sm sm:text-base leading-relaxed mb-6 font-light">
                    {fac.fullDesc}
                  </p>

                  <div className="pt-5 border-t border-stone-100">
                    <h3 className="text-xs uppercase tracking-widest text-[#734D1B] font-semibold mb-3">
                      Key Highlights
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {fac.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2.5 text-[#14171A] text-xs sm:text-sm font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#734D1B] shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Desktop (>= 1024px): Sticky narrative + scrolling visual frames */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-12 lg:gap-16 relative">
          <div className="relative h-full">
            <div className="sticky top-0 h-screen flex flex-col justify-center">
              <div className="relative w-full h-[560px] flex flex-col justify-center">
                {resortFacilities.map((fac) => {
                  const Icon = iconMap[fac.id] || Building2;
                  const isActive = activeId === fac.id;
                  return (
                    <motion.div
                      key={fac.id}
                      initial={false}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        y: isActive ? 0 : 16,
                        pointerEvents: isActive ? "auto" : "none",
                      }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0 flex flex-col justify-center w-full"
                      aria-hidden={!isActive}
                      inert={!isActive ? true : undefined}
                    >
                      <div className="w-14 h-14 rounded-full bg-[#081E18] border border-[#D8BF8A]/40 flex items-center justify-center mb-7 shadow-sm">
                        <Icon size={24} className="text-[#D8BF8A]" strokeWidth={1.6} />
                      </div>

                      <h2 className="text-4xl xl:text-5xl font-serif text-[#081E18] mb-5 leading-tight">
                        {fac.title}
                      </h2>

                      <p className="text-[#4E565D] text-lg leading-relaxed mb-8 font-light">
                        {fac.fullDesc}
                      </p>

                      <div className="pt-7 border-t border-[#D8BF8A]/35">
                        <h3 className="text-xs uppercase tracking-widest text-[#734D1B] font-semibold mb-5">
                          Key Highlights
                        </h3>
                        <ul className="grid grid-cols-2 gap-y-3.5 gap-x-6">
                          {fac.features.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 text-[#14171A] font-medium text-sm">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#734D1B] shrink-0" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-8">
            {resortFacilities.map((fac) => (
              <DesktopFacilityImageItem key={fac.id} facility={fac} setActiveId={setActiveId} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
