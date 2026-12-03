import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of use for the Murali Resort Vijayawada venue showcase and enquiry platform.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <article className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 md:px-12 max-w-3xl mx-auto">
        <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold block mb-3">
          Legal Information
        </span>
        <h1 className="text-4xl sm:text-5xl font-serif text-[#081E18] mb-8">
          Terms of Use
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-[#4E565D] leading-relaxed font-light bg-white p-6 sm:p-10 rounded-2xl border border-[#D8BF8A]/35 shadow-sm">
          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">1. Informational Purpose</h2>
            <p>
              The content, photographs, and venue descriptions on this website showcase the spaces and facilities of {siteConfig.legalName}, {siteConfig.address.city}. Submitting an online enquiry does not constitute a confirmed booking or reservation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">2. Direct Booking Arrangements</h2>
            <p>
              All venue availability, event dates, layout configurations, catering arrangements, and final terms are confirmed directly with our resort management team following an in-person or direct consultation.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">3. Intellectual Property</h2>
            <p>
              All photographs, videos, brand emblems, and copy displayed on this website belong to Murali Resort and may not be reproduced commercially without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">4. Contact</h2>
            <p>
              To discuss your upcoming event or arrange a venue tour, reach us via{" "}
              <Link href="/contact" className="text-[#734D1B] underline">
                our Contact page
              </Link>{" "}
              or call {siteConfig.phones.displayPrimary}.
            </p>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
