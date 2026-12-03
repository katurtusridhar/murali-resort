"use client";

import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { Phone, Mail, ArrowRight, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

function normalizeEventType(type: string | null): string {
  if (type === "wedding" || type === "celebration") return "wedding";
  if (type === "reception") return "reception";
  if (type === "corporate") return "corporate";
  if (type === "social") return "social";
  if (type === "accommodation" || type === "tour") return "tour";
  return "";
}

type FieldErrors = Record<string, string>;

export default function Enquiry({ standalone = true }: { standalone?: boolean }) {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");
  const defaultEventType = normalizeEventType(typeParam);

  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [deliveryMode, setDeliveryMode] = useState<"delivered" | "validated_handoff">("validated_handoff");
  const [referenceId, setReferenceId] = useState<string>("");
  const [serverError, setServerError] = useState<string>("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const [selectedEventType, setSelectedEventType] = useState<string | null>(null);
  const eventType = selectedEventType ?? defaultEventType;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    preferredDate: "",
    guestCount: "",
    message: "",
    website: "", // honeypot
  });

  const submittingLock = useRef(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (serverError) setServerError("");
  };

  const validateClient = (): FieldErrors => {
    const errs: FieldErrors = {};
    if (formData.name.trim().length < 2) {
      errs.name = "Please enter your full name (at least 2 characters).";
    }
    const phoneDigits = formData.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      errs.phone = "Please enter a valid 10 to 15 digit phone number.";
    }
    if (
      formData.email.trim() !== "" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      errs.email = "Please enter a valid email address.";
    }
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submittingLock.current) return;

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setServerError("Please correct the highlighted fields below.");
      return;
    }

    submittingLock.current = true;
    setStatus("submitting");
    setServerError("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          eventType,
          preferredDate: formData.preferredDate,
          guestCount: formData.guestCount,
          message: formData.message,
          website: formData.website,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFieldErrors(data.fieldErrors || {});
        setServerError(
          data.error || "Could not validate your enquiry. Please call or WhatsApp us directly."
        );
        setStatus("idle");
        return;
      }

      setDeliveryMode(data.mode === "delivered" ? "delivered" : "validated_handoff");
      setReferenceId(data.enquiry?.referenceId || "");
      setStatus("success");
    } catch {
      setServerError(
        "Network error while submitting. Please connect directly via WhatsApp or call +91 95025 07999."
      );
      setStatus("idle");
    } finally {
      submittingLock.current = false;
    }
  };

  const waMessage = encodeURIComponent(
    `Hello Murali Resort, I would like to enquire about hosting an event${
      referenceId ? ` (Ref: ${referenceId})` : ""
    }:\n` +
      `• Name: ${formData.name || "Guest"}\n` +
      `• Phone: ${formData.phone || "Not specified"}\n` +
      (formData.email ? `• Email: ${formData.email}\n` : "") +
      `• Event Type: ${eventType || "General Enquiry"}\n` +
      (formData.preferredDate ? `• Preferred Date: ${formData.preferredDate}\n` : "") +
      (formData.guestCount ? `• Approx. Guests: ${formData.guestCount}\n` : "") +
      `• Notes: ${formData.message || "Please share venue availability."}`
  );
  const waUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${waMessage}`;
  const mailtoUrl = siteConfig.email
    ? `mailto:${siteConfig.email}?subject=${encodeURIComponent(
        `Event Enquiry (${referenceId || "New"}) - ${formData.name || "Guest"}`
      )}&body=${waMessage}`
    : "";

  const formContent = (
    <>
      {standalone && (
        <div className="text-center max-w-2xl mb-14">
          <h2 className="text-4xl md:text-6xl font-serif text-[#081E18] mb-6">
            Now Imagine Your Event Here
          </h2>
          <p className="text-[#4E565D] text-lg">
            Share your preferred dates and event vision with our hospitality team.
          </p>
        </div>
      )}

      <div className="w-full max-w-4xl bg-white p-5 sm:p-8 md:p-12 shadow-xl relative z-20 overflow-hidden rounded-2xl border border-[#D8BF8A]/35">
        {status === "success" ? (
          <div className="flex flex-col items-center justify-center p-4 sm:p-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#081E18]/5 border border-[#734D1B]/30 flex items-center justify-center mb-5">
              {deliveryMode === "delivered" ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
              ) : (
                <WhatsAppIcon className="w-8 h-8 text-[#25D366]" />
              )}
            </div>

            {referenceId && (
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#734D1B] mb-2">
                Reference {referenceId}
              </span>
            )}

            <h3 className="text-2xl sm:text-3xl font-serif text-[#081E18] mb-3">
              {deliveryMode === "delivered"
                ? "Enquiry Received by Murali Resort"
                : "Enquiry Verified — Ready to Connect"}
            </h3>

            <p className="text-[#4E565D] text-sm sm:text-base max-w-xl mb-6 font-light leading-relaxed">
              {deliveryMode === "delivered"
                ? "Thank you! Our hospitality team has received your enquiry and will respond shortly. For immediate date confirmation, you may also message or call us directly:"
                : "Your enquiry details have been validated and formatted. To send them straight to our venue desk for immediate date availability and a guided walkthrough, tap WhatsApp or call below:"}
            </p>

            <div className="w-full max-w-lg space-y-3 mb-8">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-[#25D366] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-3 hover:bg-[#1fb857] transition-all shadow-md"
              >
                <WhatsAppIcon className="w-5 h-5 text-white shrink-0" />
                <span>Send via WhatsApp Concierge</span>
                <ArrowRight size={16} />
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <a
                  href={`tel:${siteConfig.phones.primary}`}
                  className="min-h-[44px] py-3 px-4 rounded-full border border-stone-300 text-[#081E18] font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors"
                >
                  <Phone size={14} className="text-[#734D1B]" />
                  <span>Call {siteConfig.phones.displayPrimary}</span>
                </a>

                <a
                  href={`tel:${siteConfig.phones.secondary}`}
                  className="min-h-[44px] py-3 px-4 rounded-full border border-stone-300 text-[#081E18] font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors"
                >
                  <Phone size={14} className="text-[#734D1B]" />
                  <span>Call {siteConfig.phones.displaySecondary}</span>
                </a>
              </div>

              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="w-full min-h-[44px] py-3 px-4 rounded-full border border-stone-300 text-[#081E18] font-medium text-xs uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors"
                >
                  <Mail size={14} className="text-[#734D1B]" />
                  <span>Email {siteConfig.email}</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-[#4E565D] hover:text-[#081E18] text-xs uppercase tracking-wider inline-flex items-center gap-2 font-medium transition-colors min-h-[44px] px-3"
            >
              <RefreshCw size={14} />
              <span>Edit details or start another enquiry</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="md:col-span-2 pb-2 border-b border-stone-200/80">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#734D1B] block mb-1">
                Event Enquiry Form
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#081E18]">
                Tell Us About Your Celebration
              </h2>
            </div>

            {serverError && (
              <div
                role="alert"
                className="md:col-span-2 flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm"
              >
                <AlertCircle size={18} className="text-red-700 shrink-0 mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            {/* Honeypot field for bot filtering */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                id="website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="name" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Full Name <span className="text-[#734D1B]">*</span>
              </label>
              <input
                required
                type="text"
                id="name"
                name="name"
                maxLength={100}
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors text-sm sm:text-base text-[#14171A]"
                placeholder="Your full name"
              />
              {fieldErrors.name && (
                <p id="name-error" role="alert" className="text-xs text-red-700">
                  {fieldErrors.name}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="phone" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Phone Number <span className="text-[#734D1B]">*</span>
              </label>
              <input
                required
                type="tel"
                id="phone"
                name="phone"
                maxLength={20}
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors text-sm sm:text-base text-[#14171A]"
                placeholder="+91 95025 07999"
              />
              {fieldErrors.phone && (
                <p id="phone-error" role="alert" className="text-xs text-red-700">
                  {fieldErrors.phone}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Email Address <span className="text-stone-400 font-normal">(Optional)</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                maxLength={150}
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? "email-error" : undefined}
                className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors text-sm sm:text-base text-[#14171A]"
                placeholder="you@example.com"
              />
              {fieldErrors.email && (
                <p id="email-error" role="alert" className="text-xs text-red-700">
                  {fieldErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-2 relative">
              <label htmlFor="eventType" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Event Type
              </label>
              <div className="relative">
                <select
                  id="eventType"
                  name="eventType"
                  className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors appearance-none rounded-none pr-10 text-sm sm:text-base text-[#14171A]"
                  value={eventType}
                  onChange={(e) => setSelectedEventType(e.target.value)}
                >
                  <option value="">Select Event Type</option>
                  <option value="wedding">Wedding / Muhurtham</option>
                  <option value="reception">Reception / Sangeet</option>
                  <option value="corporate">Corporate Convention / Summit</option>
                  <option value="social">Social Gathering / Milestone</option>
                  <option value="tour">Schedule a Resort Tour</option>
                  <option value="other">Other</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pointer-events-none text-stone-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="preferredDate" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Preferred Date <span className="text-stone-400 font-normal">(Optional)</span>
              </label>
              <input
                type="date"
                id="preferredDate"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors text-sm sm:text-base text-[#14171A]"
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="guestCount" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Approx. Guest Count <span className="text-stone-400 font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                id="guestCount"
                name="guestCount"
                maxLength={40}
                value={formData.guestCount}
                onChange={handleChange}
                className="w-full border-b border-stone-300 py-2.5 sm:py-3 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors text-sm sm:text-base text-[#14171A]"
                placeholder="e.g., 300 - 800 guests"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <label htmlFor="message" className="text-xs font-semibold text-[#14171A] uppercase tracking-wider block">
                Event Notes &amp; Requirements
              </label>
              <textarea
                id="message"
                name="message"
                maxLength={2000}
                rows={3}
                value={formData.message}
                onChange={handleChange}
                className="w-full border border-stone-300 py-3 px-4 bg-transparent focus:outline-none focus:border-[#081E18] transition-colors resize-none rounded-lg text-sm sm:text-base text-[#14171A]"
                placeholder="Share preferred halls, dining needs, guest accommodation requirements, or tour timing..."
              />
            </div>

            <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
              <p className="text-xs text-[#4E565D]">
                Bookings and arrangements are handled directly by our Vijayawada hospitality team.
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className="w-full sm:w-auto btn-primary-dark disabled:opacity-50"
              >
                {status === "submitting" ? "Validating..." : "Prepare & Send Enquiry"}
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );

  if (!standalone) {
    return <div className="w-full flex justify-center">{formContent}</div>;
  }

  return (
    <section className="py-16 sm:py-24 bg-[#EFE9DC]" id="enquire">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">
        {formContent}
      </div>
    </section>
  );
}
