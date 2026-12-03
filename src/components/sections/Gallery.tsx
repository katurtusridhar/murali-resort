"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { galleryItems, GalleryMediaItem } from "@/config/site";

const CATEGORIES: { id: "all" | GalleryMediaItem["category"]; label: string }[] = [
  { id: "all", label: "All Photography" },
  { id: "venues", label: "Venues & Architecture" },
  { id: "weddings", label: "Weddings & Mandapams" },
  { id: "outdoor", label: "Lawns & Twilight" },
  { id: "corporate", label: "Conventions & Summits" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<"all" | GalleryMediaItem["category"]>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleOpen = (idx: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setSelectedIndex(idx);
  };

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : 0
    );
  }, [filteredItems.length]);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % filteredItems.length : 0
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activeItem = selectedIndex !== null ? filteredItems[selectedIndex] : null;

  return (
    <>
      <section className="bg-[#081E18] text-[#F7F3EB] py-10 sm:py-16 pb-20 sm:pb-28">
        <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
          {/* Category Filter Bar */}
          <div className="w-full overflow-x-auto pb-3 mb-8 sm:mb-12 hide-scrollbar flex justify-start md:justify-center">
            <div
              role="group"
              aria-label="Gallery category filters"
              className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-full bg-[#0F2E25] border border-[#D8BF8A]/25 min-w-max"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setSelectedIndex(null);
                    }}
                    className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold transition-all min-h-[44px] whitespace-nowrap ${
                      isActive
                        ? "bg-[#D8BF8A] text-[#081E18] shadow-sm"
                        : "text-[#F7F3EB]/80 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Varied Grid (not uniform identical squares) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {filteredItems.map((item, idx) => {
              const isFeature = idx % 5 === 0 && filteredItems.length > 3;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={(e) => handleOpen(idx, e.currentTarget)}
                  className={`group relative text-left rounded-2xl overflow-hidden border border-[#D8BF8A]/20 bg-[#0F2E25] focus-ring ${
                    isFeature ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={
                      isFeature
                        ? "(max-width: 1024px) 100vw, 66vw"
                        : "(max-width: 1024px) 100vw, 33vw"
                    }
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081E18]/90 via-[#081E18]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#081E18]/75 border border-[#D8BF8A]/35 flex items-center justify-center text-[#D8BF8A] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity" aria-hidden="true">
                    <Expand size={15} />
                  </div>

                  <div className="absolute bottom-4 left-5 right-5">
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#D8BF8A] font-semibold mb-1" aria-hidden="true">
                      {item.category}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-white block leading-snug">
                      {item.title}
                      <span className="sr-only"> — Open full-screen view</span>
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Accessible Fullscreen Lightbox */}
      {activeItem && selectedIndex !== null && (
        <div
          id="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo view: ${activeItem.title}`}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061712]/95 backdrop-blur-md p-4 sm:p-6"
        >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={handleClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-[#D8BF8A] hover:text-[#081E18] text-white flex items-center justify-center transition-colors z-50 focus-ring"
            aria-label="Close image preview"
          >
            <X size={20} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#D8BF8A] hover:text-[#081E18] text-white flex items-center justify-center transition-colors z-50 focus-ring"
            aria-label="Previous image"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/10 hover:bg-[#D8BF8A] hover:text-[#081E18] text-white flex items-center justify-center transition-colors z-50 focus-ring"
            aria-label="Next image"
          >
            <ChevronRight size={24} />
          </button>

          <div
            className="relative max-w-5xl w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[62vh] sm:h-[74vh] rounded-2xl overflow-hidden shadow-2xl bg-[#081E18] border border-[#D8BF8A]/25">
              <Image
                src={activeItem.image}
                alt={activeItem.alt}
                fill
                unoptimized
                sizes="(max-width: 1024px) 100vw, 85vw"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex items-center justify-between w-full text-sm px-2">
              <span className="font-serif text-[#F7F3EB] text-lg sm:text-xl">{activeItem.title}</span>
              <span className="text-[#D8BF8A] font-medium">
                {selectedIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
