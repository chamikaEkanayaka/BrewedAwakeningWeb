import type { ReactNode } from "react";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { contactInfo } from "@/lib/contactInfo";

const social = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden>
        <path
          d="M7.5 3h9A4.5 4.5 0 0121 7.5v9a4.5 4.5 0 01-4.5 4.5h-9A4.5 4.5 0 013 16.5v-9A4.5 4.5 0 017.5 3z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="17.25" cy="6.75" r="0.75" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
        <path d="M13.5 22v-8.25h2.75l.42-3.38H13.5V8.42c0-.97.27-1.63 1.65-1.63h1.76V3.64A23.6 23.6 0 0014.23 3c-2.5 0-4.21 1.53-4.21 4.34V10.4H7v3.38h3.02V22h3.48z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://www.x.com/",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden>
        <path d="M13.9 10.5 20.5 3h-1.55l-5.7 6.6L8.5 3H3.5l7.5 10.5L3.5 21h1.55l6.02-7 4.85 7h5l-7.9-10.5L20.5 3h-6.6z" />
      </svg>
    ),
  },
] as const;

function InfoCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-espresso/10 bg-white/60 p-6 shadow-[0_12px_36px_rgba(60,42,33,0.06)] ring-1 ring-gold/10 backdrop-blur-sm md:p-7">
      <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function ContactMainSection() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-16 md:py-24"
      aria-labelledby="contact-main-heading"
    >
      <div
        className="pointer-events-none absolute -right-1/4 top-1/4 h-80 w-[60%] rounded-full bg-gold/8 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-1/4 bottom-0 h-72 w-[55%] rounded-full bg-espresso/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center lg:max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-dark">
            Visit & connect
          </p>
          <h2
            id="contact-main-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl"
          >
            We&apos;re here to help
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/75 md:text-lg">
            Stop by the café, reserve a table for a larger group, or send us a
            message — we typically reply within one business day.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10 lg:items-start">
          <div className="space-y-6 lg:col-span-5">
            <InfoCard title="Location">
              <address className="not-italic text-base leading-relaxed text-espresso/85">
                {contactInfo.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <Link
                href={contactInfo.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[2.75rem] items-center justify-center rounded-full border border-espresso/15 bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-[background-color,transform] hover:bg-espresso-light hover:-translate-y-0.5"
              >
                Open in Google Maps
              </Link>
            </InfoCard>

            <InfoCard title="Hours">
              <ul className="space-y-3 text-sm text-espresso/85">
                {contactInfo.hours.map((row) => (
                  <li
                    key={row.days}
                    className="flex flex-col gap-0.5 border-b border-espresso/8 pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:justify-between sm:gap-4"
                  >
                    <span className="font-medium text-espresso">{row.days}</span>
                    <span className="tabular-nums text-espresso/75">{row.time}</span>
                  </li>
                ))}
              </ul>
            </InfoCard>

            <InfoCard title="Phone & email">
              <p className="text-sm">
                <a
                  href={contactInfo.phoneHref}
                  className="font-medium text-espresso underline decoration-gold/35 underline-offset-4 transition hover:text-gold-dark"
                >
                  {contactInfo.phoneDisplay}
                </a>
              </p>
              <p className="mt-3 text-sm">
                <a
                  href={contactInfo.emailHref}
                  className="font-medium text-espresso underline decoration-gold/35 underline-offset-4 transition hover:text-gold-dark"
                >
                  {contactInfo.email}
                </a>
              </p>
            </InfoCard>

            <div className="rounded-2xl border border-espresso/10 bg-white/60 p-6 shadow-[0_12px_36px_rgba(60,42,33,0.06)] ring-1 ring-gold/10 backdrop-blur-sm md:p-7">
              <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
                Follow
              </h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {social.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-espresso/12 bg-cream/50 text-espresso transition-[color,background-color,border-color,transform] hover:-translate-y-0.5 hover:border-gold/35 hover:bg-gold/10"
                      aria-label={item.name}
                    >
                      {item.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-center text-sm text-espresso/60 lg:text-left">
              Prefer to book in person?{" "}
              <Link
                href="/menu"
                className="font-medium text-gold-dark underline decoration-gold/35 underline-offset-2 hover:text-espresso"
              >
                Browse the menu
              </Link>{" "}
              before you visit.
            </p>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
