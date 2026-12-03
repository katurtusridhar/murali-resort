"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, Volume2, VolumeX, ArrowRight, Film } from "lucide-react";
import { galleryItems } from "@/config/site";
import { Reveal } from "@/components/motion/MotionPrimitives";

const films = [
  {
    id: "resort-showcase",
    title: "Grand Convention Showcase",
    subtitle: "Architectural Scale & Hall Walkthrough",
    src: "/videos/resort-showcase.mp4",
    poster: "/images/gallery/venue-grand-hall-wide-1.webp",
  },
  {
    id: "celebrations-film",
    title: "Celebrations at Murali Resort",
    subtitle: "Weddings, Lawns & Traditional Hospitality",
    src: "/videos/celebrations-film.mp4",
    poster: "/images/gallery/wedding-mandapam-gold.webp",
  },
];

const previewPhotos = galleryItems.slice(0, 6);

export default function HomeGalleryFilmSection() {
  const [activeFilmIdx, setActiveFilmIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeFilm = films[activeFilmIdx];

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const selectFilm = (idx: number) => {
    setActiveFilmIdx(idx);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.load();
    }
  };

  return (
    <section
      id="moments"
      className="bg-[#081E18] text-[#F7F3EB] py-20 sm:py-28 md:py-32 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#D8BF8A]" />
              <span className="text-[#D8BF8A] uppercase tracking-[0.22em] text-xs font-semibold">
                Authentic Photography &amp; Films
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#F7F3EB] tracking-tight leading-[1.12] mb-3">
              Moments &amp; Spaces in Motion.
            </h2>
            <p className="text-[#F7F3EB]/75 text-base sm:text-lg font-light leading-relaxed">
              Every photograph and film below is captured directly at Murali Resort in Poranki, Vijayawada.
            </p>
          </div>

          <Link href="/gallery" className="btn-primary-gold shrink-0 self-start md:self-end">
            <span>Open Full Gallery</span>
            <ArrowRight size={14} />
          </Link>
        </Reveal>

        {/* Featured Authentic Resort Film Player */}
        <div className="mb-12 sm:mb-16 rounded-3xl overflow-hidden border border-[#D8BF8A]/25 bg-[#061712] shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-8 relative aspect-video bg-black">
              <video
                ref={videoRef}
                src={activeFilm.src}
                poster={activeFilm.poster}
                muted={isMuted}
                playsInline
                preload="none"
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />
              {!isPlaying && (
                <div className="absolute inset-0 bg-[#081E18]/45 flex items-center justify-center">
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={`Play ${activeFilm.title}`}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D8BF8A] text-[#081E18] flex items-center justify-center shadow-2xl hover:scale-105 transition-transform focus-ring"
                  >
                    <Play size={26} className="ml-1 fill-current" />
                  </button>
                </div>
              )}

              <div className="absolute bottom-4 right-4 flex items-center gap-2 z-10">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="btn-icon bg-[#081E18]/80 border border-white/20 text-white hover:border-[#D8BF8A] focus-ring"
                >
                  {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="btn-icon bg-[#081E18]/80 border border-white/20 text-white hover:border-[#D8BF8A] focus-ring"
                >
                  {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D8BF8A] font-semibold mb-4">
                  <Film size={14} />
                  <span>Resort Films</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F7F3EB] mb-3">
                  {activeFilm.title}
                </h3>
                <p className="text-sm text-[#F7F3EB]/75 font-light leading-relaxed mb-6">
                  {activeFilm.subtitle}
                </p>
              </div>

              <div className="space-y-3">
                {films.map((film, idx) => {
                  const selected = idx === activeFilmIdx;
                  return (
                    <button
                      key={film.id}
                      type="button"
                      onClick={() => selectFilm(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        selected
                          ? "bg-[#0F2E25] border-[#D8BF8A] text-white"
                          : "bg-white/5 border-white/10 text-[#F7F3EB]/75 hover:border-white/30"
                      }`}
                    >
                      <div className="text-xs uppercase tracking-wider text-[#D8BF8A] font-semibold mb-1">
                        Reel 0{idx + 1}
                      </div>
                      <div className="font-serif text-base">{film.title}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Curated Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {previewPhotos.map((item, idx) => (
            <Link
              key={item.id}
              href="/gallery"
              className={`group relative rounded-2xl overflow-hidden border border-white/10 bg-[#0F2E25] ${
                idx === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes={idx === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 100vw, 33vw"}
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#081E18]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#D8BF8A] font-semibold">
                    {item.category}
                  </span>
                  <span className="font-serif text-lg sm:text-xl text-white">
                    {item.title}
                  </span>
                </div>
                <ArrowRight size={16} className="text-[#D8BF8A] shrink-0 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
