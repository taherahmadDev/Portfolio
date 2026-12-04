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
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();

  if (resendKey) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim() || "Portfolio Contact <onboarding@resend.dev>";
    const subject = `Portfolio message from ${cleanName}`;
    const text = `Name: ${cleanName}\nEmail: ${cleanEmail}\nWebsite: ${site.url}\n\n${cleanMessage}`;
    const escapedName = escapeHtml(cleanName);
    const escapedEmail = escapeHtml(cleanEmail);
    const escapedMessage = escapeHtml(cleanMessage);
    const html = [
      `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#0e1626;">`,
      `<h2 style="margin:0 0 12px;">New Portfolio Message</h2>`,
      `<p style="margin:0 0 6px;"><strong>Name:</strong> ${escapedName}</p>`,
      `<p style="margin:0 0 16px;"><strong>Email:</strong> <a href="mailto:${escapedEmail}">${escapedEmail}</a></p>`,
      `<p style="white-space:pre-wrap;margin:0;padding:12px;background:#f4f6f9;border-radius:8px;">${escapedMessage}</p>`,
      `</div>`,
    ].join("");

    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
          "User-Agent": "taher-ahmad-portfolio/1.0",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [site.contactEmail],
          reply_to: [cleanEmail],
          subject,
          text,
          html,
        }),
      });

      if (response.ok) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }

      console.error(`Contact email delivery failed via Resend with status ${response.status}`);
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: "Unable to send email right now. Please use the email draft or WhatsApp option below.",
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

  if (web3FormsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "User-Agent": "taher-ahmad-portfolio/1.0",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: cleanName,
          email: cleanEmail,
          replyto: cleanEmail,
          subject: `Portfolio message from ${cleanName}`,
          message: cleanMessage,
        }),
      });

      if (response.ok) {
        return NextResponse.json({ ok: true }, { status: 200 });
      }

      console.error(`Contact email delivery failed via Web3Forms with status ${response.status}`);
      return NextResponse.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error: "Unable to send email right now. Please use the email draft or WhatsApp option below.",
        },
        { status: 502 },
      );
    } catch {
      console.error("Contact email delivery request failed via Web3Forms");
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
