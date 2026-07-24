"use client";

import { FormEvent, useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    // NOTE: wire this up to your email/CRM provider of choice (e.g. Resend, Formspree,
    // or a Next.js Route Handler at app/api/contact/route.ts) before going live.
    setTimeout(() => setStatus("sent"), 900);
  }

  if (status === "sent") {
    return (
      <div className="rounded-3xl border border-line/70 bg-haze/60 p-8 text-center">
        <p className="text-base font-semibold text-ink">Message sent</p>
        <p className="mt-2 text-sm text-steel">
          Thanks for reaching out — our team will reply shortly. For a faster response, message
          us directly on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-graphite">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            type="text"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:border-ink"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium text-graphite">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            required
            type="tel"
            className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:border-ink"
            placeholder="+27 XX XXX XXXX"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-graphite">
          Email
        </label>
        <input
          id="email"
          name="email"
          required
          type="email"
          className="w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:border-ink"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-graphite">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full resize-none rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:border-ink"
          placeholder="Tell us which iPhone you're interested in..."
        />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
