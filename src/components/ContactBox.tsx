"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { site } from "@/data/site";
import { trackPortfolioEvent } from "@/lib/analytics";

type DeliveryChannel = "email" | "whatsapp" | null;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactBox() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sentVia, setSentVia] = useState<DeliveryChannel>(null);
  const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
  const [fallbackReady, setFallbackReady] = useState(false);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function validateInputs(): { trimmedName: string; trimmedEmail: string; trimmedMessage: string } | null {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name before sending.");
      setSentVia(null);
      nameRef.current?.focus();
      return null;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setError("Please enter a valid email address so I can reply to you.");
      setSentVia(null);
      emailRef.current?.focus();
      return null;
    }

    if (!trimmedMessage) {
      setError("Please enter your message before sending.");
      setSentVia(null);
      messageRef.current?.focus();
      return null;
    }

    setError(null);
    return { trimmedName, trimmedEmail, trimmedMessage };
  }

  async function handleDirectSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = validateInputs();
    if (!values) return;

    setIsSubmitting(true);
    setError(null);
    setSentVia(null);
    setFallbackReady(false);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.trimmedName,
          email: values.trimmedEmail,
          message: values.trimmedMessage,
          website,
        }),
      });

      if (response.ok) {
        trackPortfolioEvent("contact_submit", { channel: "website_email" });
        setSubmittedEmail(values.trimmedEmail);
        setSentVia("email");
        setName("");
        setEmail("");
        setMessage("");
        return;
      }

      let serverError = "Unable to send directly right now. Use the email app or WhatsApp option below.";
      try {
        const data = (await response.json()) as { error?: string };
        if (data?.error) serverError = data.error;
      } catch {
        // Ignore non-JSON error body and keep fallback message.
      }
      setError(serverError);
      setFallbackReady(true);
    } catch {
      setError("Network error while sending. You can send via your email app or WhatsApp below.");
      setFallbackReady(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleMailtoFallback() {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const subject = `Portfolio message from ${trimmedName || "Website visitor"}`;
    const body = `Name: ${trimmedName}\nReply email: ${trimmedEmail}\n\n${trimmedMessage}`;
    const mailtoUrl = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    trackPortfolioEvent("contact_submit", { channel: "mailto_fallback" });
    window.location.href = mailtoUrl;
  }

  function handleWhatsAppSend() {
    const values = validateInputs();
    if (!values) return;

    const text = `Hello Taher, my name is ${values.trimmedName}.\nEmail: ${values.trimmedEmail}\n\n${values.trimmedMessage}`;
    const whatsappUrl = `${site.whatsapp.url}?text=${encodeURIComponent(text)}`;

    setSentVia("whatsapp");
    setFallbackReady(false);
    trackPortfolioEvent("contact_submit", { channel: "whatsapp" });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyFallback() {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const payload = `To: ${site.contactEmail}\nName: ${trimmedName}\nReply email: ${trimmedEmail}\n\n${trimmedMessage}`;

    try {
      await navigator.clipboard.writeText(payload);
      trackPortfolioEvent("contact_copy_fallback");
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError(`Clipboard unavailable. Please email ${site.contactEmail} directly.`);
    }
  }

  return (
    <form className="contact-box" onSubmit={handleDirectSubmit} noValidate aria-labelledby="contact-box-title">
      <div className="contact-box-head">
        <h3 id="contact-box-title">Send a direct message</h3>
        <p>Write your name, email, and message to send straight to {site.contactEmail}.</p>
      </div>

      <div className="contact-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Name</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={120}
            required
            placeholder="Your name"
            value={name}
            onChange={(event) => {
              setName(event.target.value);
              if (error) setError(null);
            }}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Your email</label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError(null);
            }}
          />
        </div>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          rows={4}
          maxLength={2000}
          required
          placeholder="Tell me about your project, role, or timeline..."
          value={message}
          onChange={(event) => {
            setMessage(event.target.value);
            if (error) setError(null);
          }}
        />
      </div>

      {error && (
        <div className="contact-alert" role="alert">
          <p>{error}</p>
          {fallbackReady && (
            <div className="contact-fallback-actions">
              <button type="button" className="button button-ghost button-sm" onClick={handleMailtoFallback}>
                <Mail size={14} aria-hidden="true" /> Open in Email App
              </button>
              <button type="button" className="button button-ghost button-sm" onClick={handleCopyFallback}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                {copied ? "Copied" : "Copy message"}
              </button>
            </div>
          )}
        </div>
      )}

      <div className="contact-box-actions">
        <button type="submit" className="button button-primary" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 size={16} className="spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
        <button type="button" className="button button-ghost" onClick={handleWhatsAppSend} disabled={isSubmitting}>
          <MessageCircle size={16} aria-hidden="true" /> Send via WhatsApp
        </button>
      </div>

      {sentVia === "email" && (
        <div className="contact-status" role="status" aria-live="polite">
          <p>
            Message sent to <strong>{site.contactEmail}</strong>. I&apos;ll reply to <strong>{submittedEmail}</strong> soon.
          </p>
        </div>
      )}

      {sentVia === "whatsapp" && (
        <div className="contact-status" role="status" aria-live="polite">
          <p>
            Opened WhatsApp chat for <strong>{site.whatsapp.display}</strong> with your message pre-filled.
          </p>
        </div>
      )}
    </form>
  );
}
