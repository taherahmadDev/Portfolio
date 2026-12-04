"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, MessageCircle, Send } from "lucide-react";
import { site } from "@/data/site";
import { trackPortfolioEvent } from "@/lib/analytics";

type DeliveryChannel = "email" | "whatsapp" | null;

export function ContactBox() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sentVia, setSentVia] = useState<DeliveryChannel>(null);
  const [copied, setCopied] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  function validateInputs(): { trimmedName: string; trimmedMessage: string } | null {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name before sending.");
      setSentVia(null);
      nameRef.current?.focus();
      return null;
    }

    if (!trimmedMessage) {
      setError("Please enter your message before sending.");
      setSentVia(null);
      messageRef.current?.focus();
      return null;
    }

    setError(null);
    return { trimmedName, trimmedMessage };
  }

  function handleEmailSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = validateInputs();
    if (!values) return;

    const subject = `Portfolio message from ${values.trimmedName}`;
    const body = `Name: ${values.trimmedName}\n\n${values.trimmedMessage}`;
    const mailtoUrl = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setSentVia("email");
    trackPortfolioEvent("contact_submit", { channel: "email" });
    window.location.href = mailtoUrl;
  }

  function handleWhatsAppSend() {
    const values = validateInputs();
    if (!values) return;

    const text = `Hello Taher, my name is ${values.trimmedName}.\n\n${values.trimmedMessage}`;
    const whatsappUrl = `${site.whatsapp.url}?text=${encodeURIComponent(text)}`;

    setSentVia("whatsapp");
    trackPortfolioEvent("contact_submit", { channel: "whatsapp" });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  async function handleCopyFallback() {
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    const payload = `To: ${site.contactEmail}\nName: ${trimmedName}\n\n${trimmedMessage}`;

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
    <form className="contact-box" onSubmit={handleEmailSubmit} noValidate aria-labelledby="contact-box-title">
      <div className="contact-box-head">
        <h3 id="contact-box-title">Send a direct message</h3>
        <p>Write your name and message to send straight to {site.contactEmail} or WhatsApp.</p>
      </div>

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
        <p className="contact-alert" role="alert">
          {error}
        </p>
      )}

      <div className="contact-box-actions">
        <button type="submit" className="button button-primary">
          <Send size={16} aria-hidden="true" /> Send via Email
        </button>
        <button type="button" className="button button-ghost" onClick={handleWhatsAppSend}>
          <MessageCircle size={16} aria-hidden="true" /> Send via WhatsApp
        </button>
      </div>

      {sentVia === "email" && (
        <div className="contact-status" role="status" aria-live="polite">
          <p>
            Your default email app should now open a draft to <strong>{site.contactEmail}</strong>. If no mail app is configured, copy the message below.
          </p>
          <button type="button" className="button button-ghost button-sm" onClick={handleCopyFallback}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copied ? "Copied" : "Copy message"}
          </button>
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
