"use client";

import { useEffect, useRef, useCallback, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Sparkles, Users, Building } from "lucide-react";

const TOTAL_FRAMES = 48;
const CONCURRENT_DOWNLOADS = 6;

const subscribeHeroCapabilities = (callback: () => void) => {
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

const getHeroCapabilitiesSnapshot = () => {
  if (typeof window === "undefined") return true;
  return (
    window.innerWidth < 1024 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
};

const getHeroCapabilitiesServerSnapshot = () => true;

export default function ArrivalHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const isStaticMode = useSyncExternalStore(
    subscribeHeroCapabilities,
    getHeroCapabilitiesSnapshot,
    getHeroCapabilitiesServerSnapshot
  );

  const frameCache = useRef<Map<number, HTMLImageElement>>(new Map());
  const activeDownloads = useRef<number>(0);
  const queue = useRef<number[]>([]);
  const currentRenderedFrame = useRef<number>(1);
  const processQueueRef = useRef<() => void>(() => {});

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let img = frameCache.current.get(frameIndex);
    if (!img || !img.complete || img.naturalWidth === 0) {
      let closestDiff = Infinity;
      let closestFrame = 1;
      frameCache.current.forEach((cachedImg, idx) => {
        if (cachedImg?.complete && cachedImg.naturalWidth > 0) {
          const diff = Math.abs(idx - frameIndex);
          if (diff < closestDiff) {
            closestDiff = diff;
            closestFrame = idx;
          }
        }
      });
      img = frameCache.current.get(closestFrame);
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;
    const cw = canvas.width;
    const ch = canvas.height;
    if (cw === 0 || ch === 0) return;

    const iw = img.naturalWidth || 1280;
    const ih = img.naturalHeight || 720;
    const ratio = Math.max(cw / iw, ch / ih);
    const sx = (cw - iw * ratio) / 2;
    const sy = (ch - ih * ratio) / 2;

    ctx.drawImage(img, 0, 0, iw, ih, sx, sy, iw * ratio, ih * ratio);
    currentRenderedFrame.current = frameIndex;
  }, []);

  const processQueue = useCallback(() => {
    while (activeDownloads.current < CONCURRENT_DOWNLOADS && queue.current.length > 0) {
      const nextIndex = queue.current.shift()!;
      if (frameCache.current.has(nextIndex)) continue;

      activeDownloads.current++;
      const img = new window.Image();
      const padded = String(nextIndex).padStart(2, "0");
      img.src = `/sequences/arrival/frame-${padded}.webp`;

      const onLoad = () => {
        frameCache.current.set(nextIndex, img);
        activeDownloads.current--;
        if (nextIndex === 1 || nextIndex === currentRenderedFrame.current) {
          drawFrame(nextIndex);
        }
        processQueueRef.current();
      };

      if (img.complete && img.naturalWidth > 0) {
        onLoad();
      } else {
        img.onload = onLoad;
        img.onerror = () => {
          activeDownloads.current--;
          processQueueRef.current();
        };
      }
    }
  }, [drawFrame]);

  useEffect(() => {
    processQueueRef.current = processQueue;
  }, [processQueue]);

  useEffect(() => {
    if (isStaticMode) return;

    const frame1 = new window.Image();
    frame1.src = "/sequences/arrival/frame-01.webp";
    const onFrame1 = () => {
      frameCache.current.set(1, frame1);
      drawFrame(1);
    };
    if (frame1.complete && frame1.naturalWidth > 0) onFrame1();
    else frame1.onload = onFrame1;

    const list: number[] = [];
    for (let i = 4; i <= TOTAL_FRAMES; i += 4) list.push(i);
    for (let i = 2; i <= TOTAL_FRAMES; i++) {
      if (i % 4 !== 0) list.push(i);
    }
    queue.current = list;
    processQueue();

    return () => {
      queue.current = [];
    };
  }, [isStaticMode, drawFrame, processQueue]);

  useEffect(() => {
    if (isStaticMode) return;
    const handleResize = () => {
      if (!canvasRef.current) return;
      canvasRef.current.width = window.innerWidth;
      canvasRef.current.height = window.innerHeight;
      drawFrame(currentRenderedFrame.current || 1);
    };
    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [isStaticMode, drawFrame]);

  useEffect(() => {
    if (isStaticMode) return;
    let rafId = 0;
    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / total));
      const target = Math.min(TOTAL_FRAMES, Math.max(1, Math.round(progress * (TOTAL_FRAMES - 1)) + 1));

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => drawFrame(target));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isStaticMode, drawFrame]);

  const handleSkip = () => {
    document.getElementById("door-entrance")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      aria-label="Arrival at Murali Resort"
      className={
        isStaticMode
          ? "relative z-20 w-full min-h-[100dvh] h-[100dvh] bg-[#081E18] overflow-hidden"
          : "relative z-20 w-full h-[180vh] bg-[#081E18]"
      }
    >
      <div className={`sticky top-0 w-full ${isStaticMode ? "h-[100dvh]" : "h-screen"} overflow-hidden`}>
        {/* Background Aerial View */}
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/hero-aerial-1.webp"
            alt="Aerial view of Murali Resort amid green fields in Poranki, Vijayawada"
            fill
            sizes="100vw"
            priority
            quality={88}
            className="object-cover object-[center_65%]"
          />
          {!isStaticMode && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
        </div>

        {/* Rich Emerald & Charcoal Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081E18]/85 via-[#081E18]/25 to-[#081E18]/65 pointer-events-none"
        />

        {/* Hero Overlay */}
        <div
          className={`relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col justify-between ${
            isStaticMode ? "pt-24 sm:pt-32 pb-6 sm:pb-8" : "pt-24 sm:pt-28 lg:pt-32 pb-6 sm:pb-8"
          }`}
        >
          {/* Top Narrative */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#081E18]/85 backdrop-blur-md border border-[#D8BF8A]/35 mb-4 sm:mb-5">
              <Sparkles size={13} className="text-[#D8BF8A]" />
              <span className="text-xs sm:text-sm tracking-wide text-[#D8BF8A] font-semibold">
                Poranki, Vijayawada
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-7xl font-serif text-[#F7F3EB] leading-[1.08] tracking-tight mb-4 sm:mb-5 drop-shadow-xl">
              <span className="sr-only">Murali Resort &amp; Convention Center — </span>
              Where Moments <br className="hidden sm:inline" />
              <span className="italic font-normal text-[#EFE9DC]">Become Memories.</span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#F7F3EB]/90 font-light leading-relaxed max-w-xl mb-6 sm:mb-8 drop-shadow">
              A scenic resort &amp; convention destination for weddings, grand celebrations, and executive summits amid Vijayawada&apos;s serene green landscapes.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <Link href="/contact" className="btn-primary-gold shrink-0">
                Plan Your Event
              </Link>
              <button type="button" onClick={handleSkip} className="btn-outline-light shrink-0">
                Enter The Resort
              </button>
            </div>
          </div>

          {/* Bottom Bar — Responsive Grid with Zero 390px Truncation or 768px Overlap */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-t border-white/20 pt-3.5 sm:pt-4">
            <div className="grid grid-cols-3 gap-1.5 sm:gap-4 w-full lg:w-auto">
              <div className="flex items-center gap-1.5 sm:gap-3 bg-[#081E18]/85 backdrop-blur-md px-2 sm:px-3.5 py-2 rounded-xl border border-[#D8BF8A]/25 min-w-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#D8BF8A]/15 flex items-center justify-center shrink-0 border border-[#D8BF8A]/30">
                  <Users size={12} className="text-[#D8BF8A] sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-white font-semibold leading-tight">
                    <span className="sm:hidden">2,000</span>
                    <span className="hidden sm:inline whitespace-nowrap">2,000 Capacity</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#D8BF8A] uppercase tracking-wider leading-tight">
                    <span className="sm:hidden">Capacity</span>
                    <span className="hidden sm:inline whitespace-nowrap">Combined Venue</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-3 bg-[#081E18]/85 backdrop-blur-md px-2 sm:px-3.5 py-2 rounded-xl border border-[#D8BF8A]/25 min-w-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#D8BF8A]/15 flex items-center justify-center shrink-0 border border-[#D8BF8A]/30">
                  <Building size={12} className="text-[#D8BF8A] sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-white font-semibold leading-tight">
                    <span className="sm:hidden">800</span>
                    <span className="hidden sm:inline whitespace-nowrap">800 Seated</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#D8BF8A] uppercase tracking-wider leading-tight">
                    <span className="sm:hidden">Seated</span>
                    <span className="hidden sm:inline whitespace-nowrap">Grand Hall</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-3 bg-[#081E18]/85 backdrop-blur-md px-2 sm:px-3.5 py-2 rounded-xl border border-[#D8BF8A]/25 min-w-0">
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#D8BF8A]/15 flex items-center justify-center shrink-0 border border-[#D8BF8A]/30">
                  <Sparkles size={12} className="text-[#D8BF8A] sm:w-3.5 sm:h-3.5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm text-white font-semibold leading-tight">
                    <span className="sm:hidden">Lawns</span>
                    <span className="hidden sm:inline whitespace-nowrap">Lawns &amp; Suites</span>
                  </div>
                  <div className="text-[10px] sm:text-xs text-[#D8BF8A] uppercase tracking-wider leading-tight">
                    <span className="sm:hidden">&amp; Suites</span>
                    <span className="hidden sm:inline whitespace-nowrap">On-Site Stays</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleSkip}
              className="hidden lg:inline-flex items-center gap-2 text-[#F7F3EB]/90 text-xs tracking-[0.2em] uppercase hover:text-[#D8BF8A] transition-colors group shrink-0 min-h-[44px] px-2"
            >
              <span>Scroll to step inside</span>
              <ChevronDown size={14} className="group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
