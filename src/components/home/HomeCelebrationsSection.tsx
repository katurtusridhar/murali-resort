import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { eventCategories } from "@/config/site";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";

export default function HomeCelebrationsSection() {
  return (
    <section
      id="celebrations"
      className="bg-[#EFE9DC] py-20 sm:py-28 md:py-32 text-[#14171A] border-y border-[#D8BF8A]/30 scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-[#734D1B]" />
              <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold">
                Gatherings &amp; Milestones
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#081E18] tracking-tight leading-[1.12]">
              Crafted for Every Occasion.
            </h2>
          </div>

          <Link href="/events" className="btn-primary-dark shrink-0 self-start md:self-end">
            <span>Explore Event Formats</span>
            <ArrowRight size={14} />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {eventCategories.map((cat) => (
            <StaggerItem key={cat.id}>
              <Link
                href={`/events#${cat.id}`}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-[#D8BF8A]/30 shadow-sm hover:shadow-xl transition-all duration-300 h-full"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-stone-100">
                  <Image
                    src={cat.coverImage}
                    alt={cat.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#081E18]/75 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 right-4 text-[11px] uppercase tracking-[0.18em] text-[#D8BF8A] font-semibold">
                    {cat.suitableVenues[0]}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#081E18] mb-2 group-hover:text-[#734D1B] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4E565D] font-light leading-relaxed line-clamp-3">
                      {cat.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#081E18]">
                    <span>Explore</span>
                    <ArrowRight size={14} className="text-[#734D1B] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
