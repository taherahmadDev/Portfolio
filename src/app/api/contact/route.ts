import { NextResponse } from "next/server";
import { site } from "@/data/site";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

export async function POST(request: Request) {
  let rawBody: ContactPayload;
  try {
    rawBody = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 },
    );
  }

  if (!rawBody || typeof rawBody !== "object") {
    return NextResponse.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 },
    );
  }

  // Honeypot check: silently succeed without triggering email delivery.
  if (typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  const cleanName =
    typeof rawBody.name === "string" ? rawBody.name.replace(/[\r\n]+/g, " ").trim() : "";
  const cleanEmail =
    typeof rawBody.email === "string" ? rawBody.email.replace(/[\r\n]+/g, "").trim() : "";
  const cleanMessage = typeof rawBody.message === "string" ? rawBody.message.trim() : "";

  if (!cleanName || cleanName.length > 120) {
    return NextResponse.json(
      { ok: false, code: "INVALID_INPUT", error: "Please enter a valid name (1 to 120 characters)." },
      { status: 400 },
    );
  }

  if (!cleanEmail || cleanEmail.length < 3 || cleanEmail.length > 160 || !EMAIL_REGEX.test(cleanEmail)) {
    return NextResponse.json(
      { ok: false, code: "INVALID_INPUT", error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (!cleanMessage || cleanMessage.length > 2000) {
    return NextResponse.json(
      { ok: false, code: "INVALID_INPUT", error: "Please enter a message (1 to 2000 characters)." },
      { status: 400 },
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many messages sent recently. Please wait a few minutes or reach out via WhatsApp.",
      },
      { status: 429 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();

  if (resendKey) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || site.contactEmail;
    const templateId = process.env.RESEND_TEMPLATE_ID?.trim();
    const subject = `Portfolio message from ${cleanName}`;
    const sentAtUtc = new Date().toUTCString();
    const text = `Name: ${cleanName}\nEmail: ${cleanEmail}\nSent: ${sentAtUtc}\nWebsite: ${site.url}\n\n${cleanMessage}`;
    const escapedName = escapeHtml(cleanName);
    const escapedEmail = escapeHtml(cleanEmail);
    const escapedMessage = escapeHtml(cleanMessage);
    const escapedSentAt = escapeHtml(sentAtUtc);
    const replyHref = `mailto:${escapedEmail}?subject=${encodeURIComponent("Re: Portfolio inquiry")}`;
    const html = [
      `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0e1626;max-width:600px;margin:0 auto;padding:24px;border:1px solid #dfe4ec;border-radius:14px;background:#ffffff;">`,
      `<p style="margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#2d4fe0;">PORTFOLIO CONTACT · taherahmad.vercel.app</p>`,
      `<h2 style="margin:0 0 16px;font-size:22px;color:#0e1626;">New message from ${escapedName}</h2>`,
      `<p style="margin:0 0 6px;font-size:14px;"><strong>Name:</strong> ${escapedName}</p>`,
      `<p style="margin:0 0 6px;font-size:14px;"><strong>Email:</strong> <a href="mailto:${escapedEmail}" style="color:#2d4fe0;">${escapedEmail}</a></p>`,
      `<p style="margin:0 0 18px;font-size:13px;color:#586377;"><strong>Sent:</strong> ${escapedSentAt}</p>`,
      `<div style="white-space:pre-wrap;margin:0 0 22px;padding:16px;background:#f4f6f9;border:1px solid #dfe4ec;border-radius:10px;font-size:15px;color:#0e1626;">${escapedMessage}</div>`,
      `<a href="${replyHref}" style="display:inline-block;padding:11px 20px;border-radius:999px;background:#2d4fe0;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;">Reply to ${escapedName}</a>`,
      `</div>`,
    ].join("");

    // Resend rejects payloads that include `html` or `text` alongside `template`.
    const resendPayload = templateId
      ? {
          from: fromEmail,
          to: [toEmail],
          reply_to: cleanEmail,
          subject,
          template: {
            id: templateId,
            variables: {
              SENDER_NAME: escapedName,
              SENDER_EMAIL: escapedEmail,
              MESSAGE_BODY: escapedMessage,
              SENT_AT: escapedSentAt,
              SITE_URL: escapeHtml(site.url),
            },
          },
          tags: [{ name: "source", value: "portfolio_contact" }],
        }
      : {
          from: fromEmail,
          to: [toEmail],
          reply_to: cleanEmail,
          subject,
          text,
          html,
          tags: [{ name: "source", value: "portfolio_contact" }],
        };

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
          "User-Agent": "taher-ahmad-portfolio/1.0",
        },
        body: JSON.stringify(resendPayload),
      });

      if (response.ok) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }

      const errData = (await response.json().catch(() => null)) as { name?: string } | null;
      console.error(`Contact email delivery failed via Resend (status=${response.status}, code=${errData?.name ?? "unknown"})`);
      let errorMessage = "Unable to send email right now. Please use the email draft or WhatsApp option below.";
      if (process.env.NODE_ENV !== "production") {
        if (response.status === 403) {
          errorMessage =
            "Resend rejected the recipient (403): onboarding@resend.dev can only send to the exact email address your Resend account is registered with. Create your Resend key under taherahmad20@gmail.com, set CONTACT_TO_EMAIL in .env.local, or verify a custom domain in Resend.";
        } else if (templateId && (response.status === 404 || response.status === 422)) {
          errorMessage =
            `Resend rejected the template (${response.status}): ensure RESEND_TEMPLATE_ID matches a published template ID or alias in Resend with variables SENDER_NAME, SENDER_EMAIL, MESSAGE_BODY, SENT_AT, and SITE_URL.`;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: errorMessage,
        },
        { status: 502 },
      );
    } catch {
      console.error("Contact email delivery request failed via Resend");
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: "Unable to send email right now. Please use the email draft or WhatsApp option below.",
        },
        { status: 502 },
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      code: "PROVIDER_NOT_CONFIGURED",
      error: "Direct server email is not configured yet. You can still send immediately using your email app or WhatsApp below.",
    },
    { status: 503 },
  );
}
