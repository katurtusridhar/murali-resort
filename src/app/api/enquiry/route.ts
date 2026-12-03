import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import crypto from "node:crypto";

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[^\d+]/g, ""))
    .refine((val) => {
      const digits = val.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Please enter a valid 10 to 15 digit phone number."),
  email: z
    .string()
    .trim()
    .max(150, "Email must be 150 characters or fewer.")
    .refine(
      (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
      "Please enter a valid email address."
    )
    .optional()
    .default(""),
  eventType: z
    .enum(["wedding", "reception", "corporate", "social", "tour", "other", ""])
    .optional()
    .default(""),
  preferredDate: z
    .string()
    .trim()
    .max(40)
    .refine(
      (val) => val === "" || /^\d{4}-\d{2}-\d{2}$/.test(val),
      "Please select a valid date."
    )
    .optional()
    .default(""),
  guestCount: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer.")
    .optional()
    .default(""),
  // Honeypot field: bots often auto-fill hidden fields
  website: z.string().max(200).optional().default(""),
});

// Simple sliding-window rate limiter per client IP (max 5 submissions per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const rateBuckets = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "local";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

function sanitizeText(val: string): string {
  return val.replace(/[<>]/g, "").trim();
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many enquiry requests in a short period. Please call or WhatsApp us directly.",
        },
        { status: 429 }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
    }

    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      return NextResponse.json(
        { ok: false, error: "Please check the highlighted fields.", fieldErrors },
        { status: 400 }
      );
    }

    // Silent honeypot rejection for automated spam bots
    if (parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        mode: "validated_handoff",
        referenceId: `MR-SPAM-${Date.now().toString(36).toUpperCase()}`,
      });
    }

    const clean = {
      referenceId: `MR-${crypto.randomBytes(3).toString("hex").toUpperCase()}`,
      name: sanitizeText(parsed.data.name),
      phone: sanitizeText(parsed.data.phone),
      email: sanitizeText(parsed.data.email),
      eventType: sanitizeText(parsed.data.eventType),
      preferredDate: sanitizeText(parsed.data.preferredDate),
      guestCount: sanitizeText(parsed.data.guestCount),
      message: sanitizeText(parsed.data.message),
      submittedAt: new Date().toISOString(),
    };

    // Optional verified webhook or Resend delivery when configured in server env
    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    const resendKey = process.env.RESEND_API_KEY?.trim();
    const resendTo = process.env.ENQUIRY_TO_EMAIL?.trim();

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clean),
      });
      if (!hookRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Unable to deliver enquiry right now. Please connect via WhatsApp or phone." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "delivered", enquiry: clean });
    }

    if (resendKey && resendTo) {
      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Murali Resort Enquiries <onboarding@resend.dev>",
          to: [resendTo],
          subject: `New Event Enquiry (${clean.referenceId}) - ${clean.name}`,
          text: [
            `Reference: ${clean.referenceId}`,
            `Name: ${clean.name}`,
            `Phone: ${clean.phone}`,
            `Email: ${clean.email || "Not provided"}`,
            `Event Type: ${clean.eventType || "Not specified"}`,
            `Preferred Date: ${clean.preferredDate || "Flexible"}`,
            `Guest Count: ${clean.guestCount || "Not specified"}`,
            `Message: ${clean.message || "None"}`,
          ].join("\n"),
        }),
      });
      if (!emailRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Email relay failed. Please use WhatsApp or direct call below." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "delivered", enquiry: clean });
    }

    // Honest validated handoff when no external email/webhook credentials are provisioned
    return NextResponse.json({
      ok: true,
      mode: "validated_handoff",
      enquiry: clean,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unexpected error processing your enquiry. Please call +91 95025 07999." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
