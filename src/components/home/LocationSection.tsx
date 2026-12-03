import Link from "next/link";
import { MapPin, Navigation, Compass, ExternalLink } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

export default function LocationSection() {
  return (
    <section
      id="location"
      className="bg-[#EFE9DC] py-20 sm:py-28 text-[#14171A] border-t border-[#D8BF8A]/30 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-7 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#734D1B]" />
              <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold">
                Destination &amp; Connectivity
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] tracking-tight leading-[1.12] mb-5">
              Peaceful Setting, Effortless Arrival.
            </h2>

            <p className="text-[#4E565D] text-base sm:text-lg font-light leading-relaxed mb-8 max-w-[62ch]">
              Set amidst green fields on Poranki-Nidamanuru Road in Vijayawada, Murali Resort offers serene countryside calm with direct highway access, spacious on-site parking, and a covered circular drop-off portico.
            </p>

            <div className="w-full bg-white rounded-2xl p-6 sm:p-8 border border-[#D8BF8A]/35 shadow-sm">
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-full bg-[#081E18]/5 flex items-center justify-center shrink-0 mt-0.5 border border-[#D8BF8A]/40">
                  <MapPin size={20} className="text-[#734D1B]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl text-[#081E18] font-semibold mb-1">
                    {siteConfig.legalName}
                  </h3>
                  <p className="text-sm text-[#4E565D] leading-relaxed">
                    {siteConfig.address.street}, {siteConfig.address.landmark},
                    <br />
                    {siteConfig.address.locality}, {siteConfig.address.city}, {siteConfig.address.state}{" "}
                    {siteConfig.address.postalCode}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-stone-100">
                <a
                  href={siteConfig.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs uppercase tracking-wider font-semibold text-[#081E18] hover:text-[#734D1B] transition-colors"
                >
                  <Navigation size={14} className="text-[#734D1B]" />
                  <span>Open in Google Maps</span>
                  <ExternalLink size={12} className="opacity-70" />
                </a>

                <span className="hidden sm:inline text-stone-300">|</span>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 min-h-[44px] py-2 text-xs uppercase tracking-wider font-semibold text-[#081E18] hover:text-[#734D1B] transition-colors"
                >
                  <Compass size={14} className="text-[#734D1B]" />
                  <span>Calculate Live Driving Route</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#D8BF8A]/35 shadow-sm">
              <h3 className="font-serif text-xl text-[#081E18] mb-2 font-semibold">
                Direct Poranki Road Connectivity
              </h3>
              <p className="text-sm text-[#4E565D] font-light leading-relaxed">
                Straightforward access from Vijayawada city center, Benz Circle, railway station, and Gannavaram Airport corridors.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#D8BF8A]/35 shadow-sm">
              <h3 className="font-serif text-xl text-[#081E18] mb-2 font-semibold">
                Covered Circular Portico &amp; Parking
              </h3>
              <p className="text-sm text-[#4E565D] font-light leading-relaxed">
                Guests arrive directly beneath our illuminated glass canopy into expansive on-site parking lanes.
              </p>
            </div>

            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-[#D8BF8A]/35 shadow-sm">
              <h3 className="font-serif text-xl text-[#081E18] mb-2 font-semibold">
                Dedicated Service Staging
              </h3>
              <p className="text-sm text-[#4E565D] font-light leading-relaxed">
                Separate catering and decor service entrances keep wedding ceremonies and corporate summits undisturbed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
