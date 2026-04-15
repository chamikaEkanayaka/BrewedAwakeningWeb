import Image from "next/image";
import Link from "next/link";
import { contactInfo } from "@/lib/contactInfo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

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

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-gold/20 bg-espresso text-cream">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(197,160,89,0.5) 0, transparent 45%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 py-14 lg:px-12 lg:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex max-w-xs items-start gap-3 rounded-lg outline-none ring-gold/40 focus-visible:ring-2"
            >
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] ring-1 ring-gold/25">
                <Image
                  src="/logos/navbarlogo.png"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </span>
              <span className="font-serif flex flex-col gap-0 tracking-tight">
                <span className="font-semibold leading-none text-lg text-cream">
                  Brewed
                </span>
                <span className="-mt-0.5 bg-gradient-to-r from-gold via-amber-200 to-gold-dark bg-clip-text text-base font-medium leading-none text-transparent sm:-mt-1 sm:text-lg">
                  Awakening
                </span>
              </span>
            </Link>
            <p className="mt-4 font-serif text-sm leading-relaxed text-cream/65">
              Coffee, food, and a warm seat — open early for mornings worth
              slow sipping.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold/90">
              Quick links
            </h2>
            <nav className="mt-5 flex flex-col gap-3" aria-label="Footer">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-cream/80 transition-colors hover:text-cream"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold/90">
              Contact
            </h2>
            <address className="mt-5 not-italic">
              <p className="text-sm leading-relaxed text-cream/80">
                {contactInfo.addressLines[0]}
                <br />
                {contactInfo.addressLines[1]}
              </p>
              <p className="mt-4 text-sm">
                <a
                  href={contactInfo.phoneHref}
                  className="text-cream/85 underline decoration-gold/35 underline-offset-4 transition hover:text-cream"
                >
                  {contactInfo.phoneDisplay}
                </a>
              </p>
              <p className="mt-2 text-sm">
                <a
                  href={contactInfo.emailHref}
                  className="text-cream/85 underline decoration-gold/35 underline-offset-4 transition hover:text-cream"
                >
                  {contactInfo.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.3em] text-gold/90">
              Follow
            </h2>
            <ul className="mt-5 flex flex-wrap gap-3">
              {social.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cream/15 bg-cream/5 text-cream transition-[color,background-color,border-color,transform] hover:-translate-y-0.5 hover:border-gold/35 hover:bg-gold/10 hover:text-cream"
                    aria-label={item.name}
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-gold/15 pt-8 text-center text-sm text-cream/50 sm:flex-row sm:text-left">
          <p>
            © {year} Brewed Awakening. All rights reserved.
          </p>
          <p className="text-cream/40">
            Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
