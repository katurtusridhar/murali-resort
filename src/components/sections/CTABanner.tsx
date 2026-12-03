import Link from "next/link";
import clsx from "clsx";
import { ArrowRight, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  variant?: "light" | "dark";
  showDirectActions?: boolean;
}

export default function CTABanner({
  title = "Now Imagine Your Event Here",
  subtitle,
  buttonText = "Enquire Now",
  buttonHref = "/contact",
  variant = "dark",
  showDirectActions = true,
}: CTABannerProps) {
  const isDark = variant === "dark";

  return (
    <section
      className={clsx(
        "py-16 sm:py-24 relative overflow-hidden",
        isDark ? "bg-[#081E18] text-[#F7F3EB]" : "bg-[#EFE9DC] text-[#081E18]"
      )}
    >
      {isDark && (
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[540px] h-[540px] bg-[#D8BF8A]/10 rounded-full blur-[130px] pointer-events-none"
        />
      )}

      <div className="container mx-auto px-4 sm:px-6 md:px-12 text-center flex flex-col items-center relative z-10 max-w-4xl">
        <span
          className={clsx(
            "text-xs uppercase tracking-[0.22em] font-semibold mb-4",
            isDark ? "text-[#D8BF8A]" : "text-[#734D1B]"
          )}
        >
          Direct Venue Enquiries
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif mb-6 leading-[1.1] tracking-tight">
          {title}
        </h2>

        {subtitle && (
          <p
            className={clsx(
              "text-base sm:text-lg mx-auto mb-10 max-w-2xl font-light leading-relaxed",
              isDark ? "text-[#F7F3EB]/80" : "text-[#4E565D]"
            )}
          >
            {subtitle}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            href={buttonHref}
            className={clsx(
              "w-full sm:w-auto",
              isDark ? "btn-primary-gold" : "btn-primary-dark"
            )}
          >
            <span>{buttonText}</span>
            <ArrowRight size={14} />
          </Link>

          {showDirectActions && (
            <>
              <a
                href={siteConfig.whatsapp.link}
                target="_blank"
                rel="noopener noreferrer"
                className={clsx(
                  "w-full sm:w-auto",
                  isDark ? "btn-outline-light" : "btn-outline-dark"
                )}
              >
                <WhatsAppIcon className="w-4 h-4 fill-current shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={`tel:${siteConfig.phones.primary}`}
                className={clsx(
                  "w-full sm:w-auto",
                  isDark ? "btn-outline-light" : "btn-outline-dark"
                )}
              >
                <Phone size={14} />
                <span>{siteConfig.phones.displayPrimary}</span>
              </a>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
