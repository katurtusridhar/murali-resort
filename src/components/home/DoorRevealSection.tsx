"use client";

import { useEffect, useRef, useState, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const TOTAL_FRAMES = 48;

const subscribeReducedOrMobile = (callback: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mqMobile = window.matchMedia("(max-width: 1023px)");
  const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  mqMobile.addEventListener("change", callback);
  mqReduced.addEventListener("change", callback);
  return () => {
    mqMobile.removeEventListener("change", callback);
    mqReduced.removeEventListener("change", callback);
  };
};

const getIsStatic = () => {
  if (typeof window === "undefined") return true;
  return (
    window.innerWidth < 1024 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};

export default function DoorRevealSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const frameBadgeRef = useRef<HTMLDivElement>(null);

  const [mobileEntered, setMobileEntered] = useState(false);

  const isStatic = useSyncExternalStore(
    subscribeReducedOrMobile,
    getIsStatic,
    () => true
  );

  const frameCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const currentFrame = useRef<number>(1);
  const loadedStarted = useRef(false);

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = frameCache.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      let bestDiff = Infinity;
      let bestIdx = 1;
      frameCache.current.forEach((im, idx) => {
        if (im?.complete && im.naturalWidth > 0) {
          const diff = Math.abs(idx - frameIndex);
          if (diff < bestDiff) {
            bestDiff = diff;
            bestIdx = idx;
          }
        }
      });
      img = frameCache.current.get(bestIdx);
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;
    const ratio = Math.max(cw / iw, ch / ih);
    ctx.drawImage(img, 0, 0, iw, ih, (cw - iw * ratio) / 2, (ch - ih * ratio) / 2, iw * ratio, ih * ratio);
    currentFrame.current = frameIndex;
  }, []);

  // Preload entrance sequence once section approaches viewport
  useEffect(() => {
    if (isStatic || !containerRef.current) return;

    const preloadAll = () => {
      if (loadedStarted.current) return;
      loadedStarted.current = true;
      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new window.Image();
        img.src = `/sequences/entrance/frame-${String(i).padStart(2, "0")}.webp`;
        img.onload = () => {
          frameCache.current.set(i, img);
          if (i === 1 || i === currentFrame.current) drawFrame(i);
        };
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          preloadAll();
          io.disconnect();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, [isStatic, drawFrame]);

  useEffect(() => {
    if (isStatic) return;
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      drawFrame(currentFrame.current || 1);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [isStatic, drawFrame]);

  // Choreographed 2-stage transition:
  // 0.0 -> 0.35: CSS 3D architectural glass doors swing & part open
  // 0.20 -> 1.0: Walkthrough sequence glides from Foyer -> Doorway -> Grand Convention Hall
  useEffect(() => {
    if (isStatic) return;
    let rafId = 0;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;

      const p = Math.max(0, Math.min(1, -rect.top / total));
      const doorProgress = Math.max(0, Math.min(1, p / 0.36));
      const walkProgress = Math.max(0, Math.min(1, (p - 0.14) / 0.86));
      const targetFrame = Math.min(
        TOTAL_FRAMES,
        Math.max(1, Math.round(walkProgress * (TOTAL_FRAMES - 1)) + 1)
      );

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        drawFrame(targetFrame);

        if (leftDoorRef.current && rightDoorRef.current) {
          const angle = doorProgress * 76;
          const shift = doorProgress * 92;
          const opacity = Math.max(0, 1 - Math.max(0, (doorProgress - 0.72) / 0.28));
          leftDoorRef.current.style.transform = `translate3d(-${shift}%, 0, 0) rotateY(${angle}deg)`;
          leftDoorRef.current.style.opacity = String(opacity);
          rightDoorRef.current.style.transform = `translate3d(${shift}%, 0, 0) rotateY(-${angle}deg)`;
          rightDoorRef.current.style.opacity = String(opacity);
        }

        if (frameBadgeRef.current) {
          const reveal = Math.max(0, Math.min(1, (p - 0.58) / 0.25));
          frameBadgeRef.current.style.opacity = String(reveal);
          frameBadgeRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 20}px, 0)`;
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isStatic, drawFrame]);

  if (isStatic) {
    return (
      <section
        id="door-entrance"
        className="relative z-20 bg-[#081E18] text-[#F7F3EB] py-16 sm:py-24 overflow-hidden scroll-mt-24"
      >
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-px bg-[#D8BF8A]" />
                <span className="text-[#D8BF8A] uppercase tracking-[0.22em] text-xs font-semibold">
                  Step Inside
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-serif text-[#F7F3EB] leading-[1.12] mb-5">
                From the Sunlit Glass Foyer into the Grand Hall.
              </h2>
              <p className="text-[#F7F3EB]/80 text-sm sm:text-base font-light leading-relaxed mb-6">
                Enter through our double-height glass vestibule into soaring pillarless halls crowned with coffered crystal chandeliers.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setMobileEntered((v) => !v)}
                  className="btn-primary-gold"
                >
                  {mobileEntered ? "View Glass Foyer" : "Open Grand Doors"}
                </button>
                <Link href="/venues" className="btn-outline-light">
                  <span>Explore Venues</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="md:col-span-7">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#D8BF8A]/30 shadow-2xl">
                <Image
                  src={
                    mobileEntered
                      ? "/images/gallery/venue-grand-hall-wide-1.webp"
                      : "/images/gallery/venue-foyer.webp"
                  }
                  alt={
                    mobileEntered
                      ? "Inside the Grand Convention Hall at Murali Resort"
                      : "Sunlit Glass Foyer entrance at Murali Resort"
                  }
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081E18]/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D8BF8A]">
                  <span>{mobileEntered ? "Grand Convention Hall" : "Double-Height Glass Foyer"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      id="door-entrance"
      aria-label="Architectural Entrance Reveal into the Grand Convention Hall"
      className="relative z-20 w-full h-[210vh] bg-[#081E18] scroll-mt-24"
    >
      <div className="sticky top-0 w-full h-screen overflow-hidden" style={{ perspective: "1400px" }}>
        {/* Underlying walkthrough canvas (foyer -> grand doorway -> ballroom) */}
        <div className="absolute inset-0">
          <Image
            src="/sequences/entrance/frame-01.webp"
            alt="Sunlit foyer leading to the Grand Convention Hall"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081E18]/85 via-transparent to-[#081E18]/50 pointer-events-none"
          />
        </div>

        {/* CSS 3D Architectural Double Doors */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 flex pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            ref={leftDoorRef}
            className="w-1/2 h-full bg-gradient-to-r from-[#061712] via-[#081E18] to-[#0E2B22] border-r-2 border-[#D8BF8A]/60 flex items-center justify-end pr-8 origin-left will-change-transform shadow-2xl"
          >
            <div className="text-right pr-4 border-r border-[#D8BF8A]/30">
              <span className="block text-[10px] uppercase tracking-[0.35em] text-[#D8BF8A]/80 mb-2">
                Scene 02 · Threshold
              </span>
              <span className="font-serif text-3xl lg:text-4xl text-[#F7F3EB] tracking-wide">
                Step Inside
              </span>
            </div>
          </div>

          <div
            ref={rightDoorRef}
            className="w-1/2 h-full bg-gradient-to-l from-[#061712] via-[#081E18] to-[#0E2B22] border-l-2 border-[#D8BF8A]/60 flex items-center justify-start pl-8 origin-right will-change-transform shadow-2xl"
          >
            <div className="text-left pl-4 border-l border-[#D8BF8A]/30">
              <span className="block text-[10px] uppercase tracking-[0.35em] text-[#D8BF8A]/80 mb-2">
                Murali Resort
              </span>
              <span className="font-serif italic text-3xl lg:text-4xl text-[#D8BF8A] tracking-wide">
                The Grand Hall
              </span>
            </div>
          </div>
        </div>

        {/* Venue Reveal Caption once inside the Grand Hall */}
        <div
          ref={frameBadgeRef}
          style={{ opacity: 0 }}
          className="absolute bottom-10 left-0 right-0 z-20 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6 pointer-events-auto will-change-transform"
        >
          <div className="max-w-xl bg-[#081E18]/80 backdrop-blur-xl border border-[#D8BF8A]/30 rounded-2xl p-6 shadow-2xl">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#D8BF8A] font-semibold block mb-2">
              First Venue Reveal · Grand Convention Hall
            </span>
            <h2 className="text-2xl lg:text-3xl font-serif text-[#F7F3EB] mb-2">
              Pillarless Grandeur Beneath Crystal Chandeliers.
            </h2>
            <p className="text-sm text-[#F7F3EB]/80 font-light leading-relaxed">
              From the sunlit glass foyer through the grand ceremonial doors into an unobstructed 800-seat banquet space.
            </p>
          </div>

          <Link href="/venues" className="btn-primary-gold shrink-0 self-start md:self-end">
            <span>Explore All 6 Spaces</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
