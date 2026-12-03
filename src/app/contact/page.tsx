import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MapHero from "@/components/sections/MapHero";
import Enquiry from "@/components/sections/Enquiry";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact & Enquiries — Directions, Phone & WhatsApp",
  description:
    "Contact Murali Resort in Poranki, Vijayawada for wedding, reception, and corporate event enquiries. Call +91 95025 07999 or +91 94408 83676, message via WhatsApp, or get live driving directions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <MapHero />

      <section className="relative py-14 sm:py-20 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {/* Left Column: Verified Contact Information */}
          <div className="lg:col-span-1 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-[#D8BF8A]/35 space-y-8">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#734D1B] block mb-2">
                Concierge Desk
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#081E18] mb-3">
                Contact Information
              </h2>
              <p className="text-[#4E565D] text-sm leading-relaxed font-light">
                All date availability checks, site tours, and bespoke venue arrangements are handled directly by our Vijayawada hospitality team.
              </p>
            </div>

            <div className="space-y-6 pt-5 border-t border-stone-200/80">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#D8BF8A]/40 bg-[#F7F3EB] flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin size={18} className="text-[#081E18]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#081E18] mb-1">
                    Address
                  </h3>
                  <p className="text-[#4E565D] text-xs leading-relaxed mb-2">
                    {siteConfig.address.formatted}
                  </p>
                  <a
                    href={siteConfig.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#734D1B] hover:text-[#081E18] transition-colors"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#D8BF8A]/40 bg-[#F7F3EB] flex items-center justify-center shrink-0 mt-0.5">
                  <Phone size={18} className="text-[#081E18]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#081E18] mb-1">
                    Direct Phone Lines
                  </h3>
                  <div className="flex flex-col text-[#4E565D] text-sm">
                    <a
                      href={`tel:${siteConfig.phones.primary}`}
                      className="py-1 inline-flex items-center min-h-[36px] hover:text-[#081E18] font-medium transition-colors"
                    >
                      {siteConfig.phones.displayPrimary}
                    </a>
                    <a
                      href={`tel:${siteConfig.phones.secondary}`}
                      className="py-1 inline-flex items-center min-h-[36px] hover:text-[#081E18] font-medium transition-colors"
                    >
                      {siteConfig.phones.displaySecondary}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#D8BF8A]/40 bg-[#F7F3EB] flex items-center justify-center shrink-0 mt-0.5">
                  <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#081E18] mb-1">
                    WhatsApp
                  </h3>
                  <a
                    href={siteConfig.whatsapp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-1 inline-flex items-center min-h-[36px] text-[#4E565D] text-sm font-medium hover:text-[#15803d] transition-colors"
                  >
                    Message {siteConfig.phones.displayPrimary}
                  </a>
                </div>
              </div>

              {siteConfig.email && (
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full border border-[#D8BF8A]/40 bg-[#F7F3EB] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={18} className="text-[#081E18]" />
                  </div>
                  <div>
                    <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#081E18] mb-1">
                      Email
                    </h3>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="py-1 inline-flex items-center min-h-[36px] text-[#4E565D] text-sm hover:text-[#081E18] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full border border-[#D8BF8A]/40 bg-[#F7F3EB] flex items-center justify-center shrink-0 mt-0.5">
                  <Clock size={18} className="text-[#081E18]" />
                </div>
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#081E18] mb-1">
                    Visiting Hours
                  </h3>
                  <p className="text-[#4E565D] text-xs leading-relaxed">
                    {siteConfig.operatingHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-2">
            <Suspense
              fallback={
                <div className="h-[520px] bg-white rounded-2xl border border-stone-200 flex items-center justify-center italic text-[#4E565D]">
                  Loading enquiry form...
                </div>
              }
            >
              <Enquiry standalone={false} />
            </Suspense>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
