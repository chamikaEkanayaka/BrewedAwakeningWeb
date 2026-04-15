"use client";

import { useState, type FormEvent } from "react";
import { contactInfo } from "@/lib/contactInfo";

const subjects = [
  { value: "general", label: "General inquiry" },
  { value: "reservation", label: "Table reservation" },
  { value: "catering", label: "Catering & events" },
  { value: "feedback", label: "Feedback" },
] as const;

function buildMailtoBody(fields: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  const lines = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    fields.phone ? `Phone: ${fields.phone}` : null,
    "",
    fields.message,
  ].filter(Boolean);
  return lines.join("\n");
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<(typeof subjects)[number]["value"]>(
    "general",
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message.");
      return;
    }

    const subjectLabel =
      subjects.find((s) => s.value === subject)?.label ?? subject;
    const mailSubject = `[Brewed Awakening] ${subjectLabel}`;
    const body = buildMailtoBody({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subjectLabel,
      message: message.trim(),
    });

    const mailto = `${contactInfo.emailHref}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-espresso/15 bg-white/80 px-4 py-3 text-espresso shadow-sm outline-none ring-gold/30 transition-[border-color,box-shadow] placeholder:text-espresso/40 focus:border-gold/40 focus:ring-2";

  return (
    <div
      className="rounded-2xl border border-gold/25 bg-white/70 p-6 shadow-[0_16px_48px_rgba(60,42,33,0.08)] ring-1 ring-espresso/5 backdrop-blur-sm md:p-8"
      id="contact-form"
    >
      <h2 className="font-serif text-2xl font-semibold text-espresso">
        Send a message
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-espresso/70">
        Share a question or reservation request. We&apos;ll open your email app
        with this note ready to send to{" "}
        <a
          href={contactInfo.emailHref}
          className="font-medium text-gold-dark underline decoration-gold/35 underline-offset-2 hover:text-espresso"
        >
          {contactInfo.email}
        </a>
        .
      </p>

      <form className="mt-8 space-y-5" onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="contact-name" className="text-sm font-medium text-espresso">
            Name <span className="text-gold-dark">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
            required
            aria-required
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-email" className="text-sm font-medium text-espresso">
              Email <span className="text-gold-dark">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
              required
              aria-required
            />
          </div>
          <div>
            <label htmlFor="contact-phone" className="text-sm font-medium text-espresso">
              Phone <span className="text-espresso/45">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="text-sm font-medium text-espresso">
            Topic
          </label>
          <select
            id="contact-subject"
            name="subject"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value as (typeof subjects)[number]["value"])
            }
            className={`${inputClass} cursor-pointer`}
          >
            {subjects.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="text-sm font-medium text-espresso">
            Message <span className="text-gold-dark">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className={`${inputClass} resize-y min-h-[8rem]`}
            required
            aria-required
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-red-800" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-full bg-gradient-to-br from-gold via-amber-200 to-gold-dark px-8 py-3.5 text-base font-semibold text-espresso shadow-[0_8px_32px_rgba(197,160,89,0.35)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(197,160,89,0.45)] active:translate-y-0 sm:w-auto"
        >
          Send message
        </button>
        <p className="text-xs leading-relaxed text-espresso/55">
          Sending opens your default email app with this note. If nothing opens,
          email us at{" "}
          <a
            href={contactInfo.emailHref}
            className="font-medium text-gold-dark underline decoration-gold/30 underline-offset-2"
          >
            {contactInfo.email}
          </a>{" "}
          or call{" "}
          <a
            href={contactInfo.phoneHref}
            className="font-medium text-gold-dark underline decoration-gold/30 underline-offset-2"
          >
            {contactInfo.phoneDisplay}
          </a>
          .
        </p>
      </form>
    </div>
  );
}
