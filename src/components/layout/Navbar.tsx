"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";

const navLinks = [
  { name: "Venues", href: "/venues" },
  { name: "Events", href: "/events" },
  { name: "Facilities", href: "/facilities" },
  { name: "Gallery", href: "/gallery" },
  { name: "FAQ", href: "/faq" },
];

export default function Navbar({ transparentOverHero = false }: { transparentOverHero?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(!transparentOverHero);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!transparentOverHero) return;
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparentOverHero]);

  // Body scroll lock, Escape close, focus placement & focus trap inside mobile drawer
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const drawer = drawerRef.current;
    const focusables = drawer
      ? Array.from(drawer.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      : [];
    focusables[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      } else if (e.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const isCapsule = isScrolled || mobileMenuOpen || !transparentOverHero;

  return (
    <>
      {transparentOverHero && (
        <div
          aria-hidden="true"
          className={clsx(
            "fixed top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#081E18]/85 via-[#081E18]/35 to-transparent pointer-events-none z-40 transition-opacity duration-500",
            isScrolled ? "opacity-0" : "opacity-100"
          )}
        />
      )}

      <header
        className={clsx(
          "fixed left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isCapsule
            ? "top-2.5 md:top-4 px-3 sm:px-4"
            : "top-0 px-3.5 sm:px-6 md:px-12 py-4 sm:py-5"
        )}
      >
        <div
          className={clsx(
            "w-full relative isolate flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            isCapsule
              ? "max-w-6xl bg-[#081E18]/92 backdrop-blur-xl border border-[#D8BF8A]/25 shadow-[0_12px_36px_rgba(8,30,24,0.35)] rounded-full p-1.5 sm:p-2 pl-3.5 sm:pl-5 pr-1.5 sm:pr-2.5"
              : "max-w-7xl bg-transparent border-transparent shadow-none rounded-none py-0 px-0"
          )}
        >
          {/* Left: Brand Logo & Title */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0 min-h-[44px]">
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 flex items-center justify-center">
              <Image
                src="/images/logo.png"
                alt="Murali Resort Emblem"
                fill
                sizes="36px"
                className="object-contain group-hover:scale-105 transition-transform"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <span
                className={clsx(
                  "text-[#F7F3EB] transition-all duration-300",
                  isCapsule
                    ? "font-serif font-medium text-base sm:text-lg tracking-[0.06em]"
                    : "font-serif text-base sm:text-xl font-medium tracking-[0.08em] uppercase group-hover:text-[#D8BF8A]"
                )}
              >
                Murali Resort
              </span>
              <span
                className={clsx(
                  "text-[11px] tracking-[0.16em] uppercase text-[#D8BF8A] font-medium transition-all duration-300",
                  isCapsule ? "hidden" : "block leading-tight"
                )}
              >
                Vijayawada
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.18em] font-medium text-[#F7F3EB]/90"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href || pathname?.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={clsx(
                    "py-2 inline-flex items-center min-h-[44px] transition-colors whitespace-nowrap",
                    isActive
                      ? "text-[#D8BF8A] font-semibold underline underline-offset-8 decoration-[#D8BF8A]"
                      : "text-[#F7F3EB]/90 hover:text-[#D8BF8A]"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={`tel:${siteConfig.phones.primary}`}
              className="hidden xl:inline-flex items-center gap-2 text-xs text-[#D8BF8A] hover:text-white transition-colors min-h-[44px] px-2 font-medium"
              aria-label={`Call Murali Resort at ${siteConfig.phones.displayPrimary}`}
            >
              <Phone size={13} />
              <span>{siteConfig.phones.displayPrimary}</span>
            </a>
            <Link href="/contact" className="btn-primary-gold shrink-0 whitespace-nowrap">
              Enquire Now
            </Link>
          </div>

          {/* Mobile & Tablet View Controls */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <Link href="/contact" className="btn-primary-gold !px-4 !py-2 shrink-0 whitespace-nowrap">
              <span>Enquire</span>
              <span className="hidden sm:inline"> Now</span>
            </Link>
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="btn-icon text-[#F7F3EB] hover:text-[#D8BF8A] transition-colors focus-ring"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Backdrop Overlay */}
      {mobileMenuOpen && (
        <div
          onClick={() => {
            setMobileMenuOpen(false);
            toggleBtnRef.current?.focus();
          }}
          className="fixed inset-0 z-40 bg-[#081E18]/70 backdrop-blur-sm lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Mobile & Tablet Menu Drawer */}
      {mobileMenuOpen && (
        <div
          ref={drawerRef}
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="fixed top-20 md:top-24 left-4 right-4 z-50 bg-[#081E18]/98 backdrop-blur-2xl border border-[#D8BF8A]/25 rounded-2xl p-6 shadow-2xl max-w-md mx-auto lg:hidden"
        >
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-white/10">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#D8BF8A] font-semibold">
              Explore Murali Resort
            </span>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                toggleBtnRef.current?.focus();
              }}
              className="btn-icon text-[#F7F3EB]/80 hover:text-white focus-ring"
              aria-label="Close navigation menu"
            >
              <X size={18} />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1 text-sm uppercase tracking-widest font-medium text-[#F7F3EB]/90">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={clsx(
                "py-3.5 border-b border-white/10 transition-colors",
                pathname === "/" ? "text-[#D8BF8A] font-semibold" : "hover:text-[#D8BF8A]"
              )}
            >
              Home
            </Link>
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={clsx(
                    "py-3.5 border-b border-white/10 transition-colors",
                    isActive ? "text-[#D8BF8A] font-semibold" : "hover:text-[#D8BF8A]"
                  )}
                >
                  {link.name}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className={clsx(
                "py-3.5 transition-colors",
                pathname === "/contact" ? "text-[#D8BF8A] font-semibold" : "hover:text-[#D8BF8A]"
              )}
            >
              Contact &amp; Directions
            </Link>
          </nav>

          <div className="mt-5 pt-4 border-t border-white/10 flex flex-col gap-2.5 text-xs text-[#F7F3EB]/80">
            <a
              href={`tel:${siteConfig.phones.primary}`}
              className="inline-flex items-center gap-2.5 py-2 hover:text-[#D8BF8A] transition-colors"
            >
              <Phone size={14} className="text-[#D8BF8A]" />
              <span>{siteConfig.phones.displayPrimary}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
