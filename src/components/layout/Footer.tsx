import Image from "next/image";
import Link from "next/link";
import { MapPin, Phone, Navigation, ExternalLink, Mail } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/config/site";

export default function Footer() {
  return (
    <footer className="relative bg-[#081E18] text-[#F7F3EB]/85 py-16 md:py-20 border-t border-[#D8BF8A]/20">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 mb-14">
          {/* Brand & About */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="relative w-9 h-9 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="Murali Resort Logo"
                  fill
                  sizes="36px"
                  className="object-contain"
                />
              </div>
              <span className="font-serif text-xl tracking-[0.14em] text-[#F7F3EB] uppercase font-normal group-hover:text-[#D8BF8A] transition-colors">
                Murali Resort
              </span>
            </Link>

            <p className="text-sm text-[#F7F3EB]/75 font-light leading-relaxed max-w-md mb-6">
              A distinguished destination for weddings, receptions, corporate conventions, and family milestones in Vijayawada. Featuring a pillarless Grand Convention Hall, Panoramic Glass Boutique Hall, open-air lawns, and private guest suites.
            </p>

            <span className="text-xs text-[#D8BF8A] uppercase tracking-[0.2em] font-medium">
              {siteConfig.locationName}
            </span>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D8BF8A] mb-6">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm font-light">
              <li>
                <Link href="/" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/venues" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Venue Spaces
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Events &amp; Celebrations
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Facilities &amp; Amenities
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Photo &amp; Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D8BF8A] transition-colors inline-flex items-center min-h-[36px]">
                  Enquire &amp; Directions
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Contact & Address */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-[#D8BF8A] mb-6">
              Contact &amp; Location
            </h3>

            <div className="space-y-4 text-sm font-light">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D8BF8A] mt-1 shrink-0" />
                <span className="text-[#F7F3EB]/85 leading-relaxed">
                  {siteConfig.address.formatted}
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={16} className="text-[#D8BF8A] mt-2 shrink-0" />
                <div className="flex flex-col gap-0.5">
                  <a
                    href={`tel:${siteConfig.phones.primary}`}
                    className="inline-flex items-center min-h-[36px] text-[#F7F3EB] hover:text-[#D8BF8A] transition-colors font-medium"
                  >
                    {siteConfig.phones.displayPrimary}
                  </a>
                  <a
                    href={`tel:${siteConfig.phones.secondary}`}
                    className="inline-flex items-center min-h-[36px] text-[#F7F3EB]/80 hover:text-[#D8BF8A] transition-colors text-xs"
                  >
                    {siteConfig.phones.displaySecondary}
                  </a>
                </div>
              </div>

              {siteConfig.email && (
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-[#D8BF8A] shrink-0" />
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="inline-flex items-center min-h-[36px] text-[#F7F3EB]/85 hover:text-[#D8BF8A] transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              )}

              <div>
                <a
                  href={siteConfig.whatsapp.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 min-h-[44px] text-[#F7F3EB] hover:text-[#4ade80] transition-colors group"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0 group-hover:scale-105 transition-transform" />
                  <span>WhatsApp: {siteConfig.phones.displayPrimary}</span>
                </a>
              </div>

              <div>
                <a
                  href={siteConfig.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] text-xs uppercase tracking-wider font-semibold text-[#D8BF8A] hover:text-white transition-colors"
                >
                  <Navigation size={13} />
                  <span>Open Google Maps Pin</span>
                  <ExternalLink size={11} className="opacity-75" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F3EB]/65 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6">
            <Link href="/privacy" className="hover:text-[#D8BF8A] transition-colors min-h-[36px] inline-flex items-center">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#D8BF8A] transition-colors min-h-[36px] inline-flex items-center">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
