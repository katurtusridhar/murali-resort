import type { Metadata } from "next";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTABanner from "@/components/sections/CTABanner";
import { faqs } from "@/config/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Venues, Dining & Enquiries",
  description:
    "Find answers about Murali Resort's Vijayawada location, convention hall capacity, traditional dining wing, on-site guest suites, and how to schedule a venue walk-through.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <header className="pt-28 sm:pt-36 md:pt-44 pb-12 sm:pb-16 px-4 sm:px-6 md:px-12 bg-[#081E18] text-[#F7F3EB] text-center">
        <div className="max-w-3xl mx-auto">
          <span className="text-[#D8BF8A] uppercase tracking-[0.24em] text-xs font-semibold block mb-4">
            Planning Information
          </span>
          <h1 className="text-4xl sm:text-6xl font-serif leading-[1.08] mb-5">
            Frequently Asked Questions
          </h1>
          <p className="text-[#F7F3EB]/80 text-base sm:text-lg font-light leading-relaxed">
            Helpful details about hosting weddings, receptions, and corporate events at Murali Resort in Poranki, Vijayawada.
          </p>
        </div>
      </header>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((item, idx) => (
            <details
              key={item.q}
              open={idx === 0}
              className="group bg-white rounded-2xl border border-[#D8BF8A]/35 shadow-sm overflow-hidden"
            >
              <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none font-serif text-lg sm:text-xl text-[#081E18] font-medium select-none min-h-[64px]">
                <span>{item.q}</span>
                <ChevronDown
                  size={18}
                  className="text-[#734D1B] shrink-0 transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-[#4E565D] font-light leading-relaxed border-t border-stone-100">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      <CTABanner
        title="Have Specific Questions About Your Dates?"
        subtitle="Speak directly with our hospitality team for hall walkthroughs and customized event planning."
        buttonText="Contact Our Team"
        buttonHref="/contact"
        variant="dark"
      />
      <Footer />
    </main>
  );
}
