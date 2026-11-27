import { NextRequest, NextResponse } from "next/server";
import { validateContactPayload } from "@/lib/contact-schema";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = ipRequests.get(ip);
  if (!entry || now > entry.resetAt) {
    ipRequests.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many enquiries sent recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, message: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    // Spam protection: honeypot field must remain empty
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: false, message: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }

    // Spam protection: reject instant automated submissions (< 1.5s)
    if (
      typeof body.formLoadedAt === "number" &&
      Date.now() - body.formLoadedAt < 1500
    ) {
      return NextResponse.json(
        { ok: false, message: "Submission was sent too quickly. Please try again." },
        { status: 400 }
      );
    }

    const validation = validateContactPayload(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors: validation.errors,
        },
        { status: 422 }
      );
    }

    const payload = validation.normalized;
    const resendKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendKey) {
      const toEmail = process.env.CONTACT_TO_EMAIL || "hello@studio-example.com";
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || "STUDIO <onboarding@resend.dev>";

      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.email,
          subject: `New Project Enquiry: ${payload.businessName} (${payload.projectType})`,
          text: [
            `Name: ${payload.name}`,
            `Email: ${payload.email}`,
            `Business: ${payload.businessName}`,
            `Country: ${payload.country}`,
            `Project Type: ${payload.projectType}`,
            `Budget Range: ${payload.budgetRange}`,
            `Expected Timeline: ${payload.expectedTimeline}`,
            "",
            "Project Description:",
            payload.projectDescription,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your enquiry via email right now. Please email us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Enquiry received. We will respond within two business days.",
      });
    }

    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "studio-contact-form",
          submittedAt: new Date().toISOString(),
          ...payload,
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "The enquiry backend returned an error. Please email us directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Enquiry received. We will respond within two business days.",
      });
    }

    // Never fake a successful submission when no transport backend is configured.
    return NextResponse.json(
      {
        ok: false,
        message:
          "The automated submission backend (RESEND_API_KEY or CONTACT_WEBHOOK_URL) is not configured yet. Please send your brief directly by email.",
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Unexpected server error. Please try again later." },
      { status: 500 }
    );
  }
}
