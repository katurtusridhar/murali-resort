import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy practices for enquiries submitted through Murali Resort, Vijayawada.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="relative min-h-screen bg-[#F7F3EB] text-[#14171A]">
      <Navbar />

      <article className="pt-28 sm:pt-36 pb-20 px-4 sm:px-6 md:px-12 max-w-3xl mx-auto">
        <span className="text-[#734D1B] uppercase tracking-[0.22em] text-xs font-semibold block mb-3">
          Legal Information
        </span>
        <h1 className="text-4xl sm:text-5xl font-serif text-[#081E18] mb-8">
          Privacy Policy
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-[#4E565D] leading-relaxed font-light bg-white p-6 sm:p-10 rounded-2xl border border-[#D8BF8A]/35 shadow-sm">
          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">1. Enquiry Information</h2>
            <p>
              When you submit an enquiry on the {siteConfig.legalName} website, we collect only the details you choose to provide (such as your name, phone number, optional email address, event type, preferred date, approximate guest count, and event notes) for the purpose of responding to your venue enquiry.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">2. No Online Financial Transactions</h2>
            <p>
              This website is an informational and event-enquiry platform. We do not collect payment card details, bank credentials, or online checkout payments through this website.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">3. Location &amp; Route Assistance</h2>
            <p>
              If you click &ldquo;Calculate My Route&rdquo; on our Contact page, your browser asks for your permission to read your current coordinates solely in your browser to request a driving route from OpenStreetMap/OSRM. Your location is never stored on our servers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-[#081E18] mb-2">4. Contact Us</h2>
            <p>
              For questions regarding your enquiry data, please call {siteConfig.phones.displayPrimary} or visit our{" "}
              <Link href="/contact" className="text-[#734D1B] underline">
                Contact page
              </Link>.
            </p>
          </section>
        </div>
      </article>

      <Footer />
    </main>
  );
}
