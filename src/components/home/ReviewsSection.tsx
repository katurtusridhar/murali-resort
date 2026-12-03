"use client";

import { useState } from "react";
import { Star, CheckCircle2, ExternalLink, MessageSquareQuote, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/config/site";

interface GoogleReview {
  id: string;
  author: string;
  rating: number;
  category: string;
  categoryFilter: "all" | "weddings" | "meetings" | "conventions";
  text: string;
}

const googleReviewsData: GoogleReview[] = [
  {
    id: "review-1",
    author: "Pemmaraju Mohan",
    rating: 5,
    category: "Weddings & Large Functions",
    categoryFilter: "weddings",
    text: "Very spacious place for conducting marriage and other big functions. Big car parking and sufficient for good number of gathering.",
  },
  {
    id: "review-2",
    author: "Triveni Velaga",
    rating: 5,
    category: "Grand Convention Halls",
    categoryFilter: "conventions",
    text: "Very good and big convention halls and huge parking area",
  },
  {
    id: "review-3",
    author: "pandu",
    rating: 5,
    category: "Meetings & Family Celebrations",
    categoryFilter: "meetings",
    text: "Wow Murali resort is the best option for function Hall. And also it's best option for meetings. I enjoyed meetings here I attended two times here in murali resorts. I thoroughly enjoyed with my family especially my kids spent good time here. Waiting to visit again when I get the opertunity...",
  },
  {
    id: "review-4",
    author: "Medapati Sai Krishna Reddy",
    rating: 4,
    category: "1,500-Capacity Banquets",
    categoryFilter: "conventions",
    text: "One of the best convention halls for functions. It easily holds up to 1,500 people, and the service is great. The resort is located in a peaceful area away from the busy city. Everything was well designed.",
  },
];

const filterCategories = [
  { id: "all", label: "All Reviews (4)" },
  { id: "weddings", label: "Weddings & Banquets" },
  { id: "conventions", label: "Conventions & Scale" },
  { id: "meetings", label: "Meetings & Families" },
] as const;

export default function ReviewsSection() {
  const [activeFilter, setActiveFilter] = useState<"all" | "weddings" | "meetings" | "conventions">("all");

  const filteredReviews = googleReviewsData.filter((review) =>
    activeFilter === "all" ? true : review.categoryFilter === activeFilter
  );

  return (
    <section
      id="reviews"
      aria-label="Google Maps Guest Reviews"
      className="relative w-full bg-[#F7F3EB] py-20 sm:py-28 md:py-32 text-[#14171A] border-t border-[#D8BF8A]/30 z-20 overflow-hidden scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl relative z-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#734D1B]" />
              <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold">
                Guest Impressions
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] tracking-tight leading-[1.12] mb-4">
              Verified Experiences on Google Maps.
            </h2>

            <p className="text-[#4E565D] text-base sm:text-lg font-light leading-relaxed">
              Feedback shared by hosts and attendees who celebrated weddings, conventions, and family milestones at Murali Resort.
            </p>
          </div>

          <div className="w-full sm:w-auto bg-white rounded-2xl p-5 sm:p-6 border border-[#D8BF8A]/35 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between sm:justify-start gap-5 shrink-0 self-start lg:self-end">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#F7F3EB] border border-stone-200 flex items-center justify-center shrink-0">
                <svg className="w-7 h-7" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z" />
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.16 0 9.94 0 12s.45 3.84 1.25 5.42l4.03-3.15z" />
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z" />
                </svg>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-serif text-2xl font-bold text-[#081E18] leading-none">4.5</span>
                  <div
                    role="img"
                    className="flex items-center gap-0.5"
                    aria-label="Rated 4.5 out of 5 stars based on 1300+ Google reviews"
                  >
                    {[1, 2, 3, 4].map((star) => (
                      <Star key={star} size={15} className="fill-[#FBBC04] text-[#FBBC04]" />
                    ))}
                    <div className="relative w-[15px] h-[15px]">
                      <Star size={15} className="text-stone-300" />
                      <div className="absolute inset-0 overflow-hidden w-[50%]">
                        <Star size={15} className="fill-[#FBBC04] text-[#FBBC04]" />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-[#4E565D] font-medium">
                  Verified Google Rating · <span className="text-[#081E18] font-semibold">1,300+ reviews</span>
                </p>
              </div>
            </div>

            <a
              href={siteConfig.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-dark shrink-0"
            >
              <span>View On Maps</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="w-full overflow-x-auto pb-2 mb-10 hide-scrollbar">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 p-1.5 bg-[#EFE9DC] rounded-full border border-[#D8BF8A]/35 min-w-max">
            {filterCategories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveFilter(cat.id)}
                  className={`btn-pill ${isActive ? "btn-pill-active" : "btn-pill-inactive"}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((review) => (
              <motion.article
                layout
                key={review.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D8BF8A]/35 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group relative"
              >
                <MessageSquareQuote
                  size={36}
                  className="absolute top-6 right-6 text-stone-200/80 group-hover:text-[#734D1B]/25 transition-colors pointer-events-none"
                  aria-hidden="true"
                />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pr-10">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#081E18]">
                      {review.author}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#F7F3EB] text-[#734D1B] border border-[#D8BF8A]/40 shrink-0">
                      <Sparkles size={11} />
                      <span>{review.category}</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1 mb-4">
                    <div role="img" className="flex items-center gap-0.5" aria-label={`Rated ${review.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={15}
                          className={
                            i < review.rating
                              ? "fill-[#FBBC04] text-[#FBBC04]"
                              : "fill-stone-200 text-stone-200"
                          }
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <blockquote className="text-[#4E565D] text-sm sm:text-base font-light leading-relaxed mb-6">
                    &ldquo;{review.text}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-[#4E565D]">
                  <div className="flex items-center gap-1.5 min-h-[36px]">
                    <CheckCircle2 size={14} className="text-emerald-700 shrink-0" />
                    <span className="font-medium">Verified Google Review</span>
                  </div>

                  <a
                    href={siteConfig.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#734D1B] min-h-[36px] inline-flex items-center gap-1 font-medium transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink size={11} />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
