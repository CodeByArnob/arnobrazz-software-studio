"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { STUDIO_CONTACT } from "@/data/studio";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { useSoundEngine } from "@/components/SoundEngine";

const TOPICS = [
  "Product Support",
  "Early Access & Testing (FRAMORA)",
  "Commercial Licensing & Custom Software",
  "General Studio Inquiry",
];

export function StudioInquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { playClick } = useSoundEngine();

  const mailtoHref = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(
    `[Arnobrazz Studio] ${topic} from ${name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nReply Email: ${email}\nTopic: ${topic}\n\n${message}`
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    playClick();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="liquid-glass-elevated rounded-2xl p-7 sm:p-8">
        <div className="flex items-center gap-2.5 text-status-released">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span className="text-[13px] font-semibold uppercase tracking-wider">
            Inquiry Ready to Send
          </span>
        </div>
        <h3 className="mt-4 font-display text-2xl font-bold text-ink-bright">
          Thank you, {name}.
        </h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
          Your inquiry about <strong className="text-ink-bright">{topic}</strong>{" "}
          is formatted and ready. Open your mail client below to send it directly
          to{" "}
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="font-semibold text-accent underline underline-offset-4"
          >
            {STUDIO_CONTACT.email}
          </a>
          , or copy our email address in one click.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            onClick={playClick}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Open in Email App</span>
          </a>

          <CopyEmailButton label={`Copy ${STUDIO_CONTACT.email}`} />

          <button
            type="button"
            onClick={() => {
              playClick();
              setSubmitted(false);
            }}
            className="rounded-xl border border-border px-4 py-3 text-sm font-semibold text-ink-secondary transition-colors hover:border-border-strong hover:text-ink-bright"
          >
            Edit Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="liquid-glass-elevated space-y-5 rounded-2xl p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-ink-bright"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-2 w-full rounded-xl border border-border bg-canvas/90 px-4 py-3 text-[15px] text-ink-bright placeholder:text-ink-muted placeholder:opacity-100 focus:border-accent focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-ink-bright"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 w-full rounded-xl border border-border bg-canvas/90 px-4 py-3 text-[15px] text-ink-bright placeholder:text-ink-muted placeholder:opacity-100 focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-sm font-semibold text-ink-bright"
        >
          Inquiry Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-2 w-full rounded-xl border border-border bg-canvas/85 px-4 py-3 text-[15px] text-ink-bright focus:border-accent focus:outline-none"
        >
          {TOPICS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-ink-bright"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us which product you are inquiring about or how we can help..."
          className="mt-2 w-full rounded-xl border border-border bg-canvas/90 px-4 py-3 text-[15px] text-ink-bright placeholder:text-ink-muted placeholder:opacity-100 focus:border-accent focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-accent-ink shadow-sm transition-colors hover:bg-accent-hover"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Compose Email Inquiry</span>
        </button>

        <span className="text-sm text-ink-secondary">
          Direct email:{" "}
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="font-semibold text-ink-bright hover:text-accent"
          >
            {STUDIO_CONTACT.email}
          </a>
        </span>
      </div>
    </form>
  );
}
