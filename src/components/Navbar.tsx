"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMobile = () => setOpen(false);

  return (
    <header
      className={[
        "sticky top-0 w-full border-b transition-[box-shadow,background-color,border-color] duration-300",
        open ? "z-[210]" : "z-50",
        scrolled
          ? "border-gold/25 bg-espresso/95 shadow-[0_12px_40px_rgba(28,18,14,0.45)] backdrop-blur-md"
          : "border-gold/10 bg-espresso/92 backdrop-blur-sm",
      ].join(" ")}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.25rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex min-w-0 shrink items-center gap-3 rounded-lg outline-none ring-gold/50 focus-visible:ring-2"
        >
          <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl shadow-[0_4px_14px_rgba(0,0,0,0.25)] ring-1 ring-gold/20 transition-transform duration-300 group-hover:scale-[1.02] sm:h-12 sm:w-12">
            <Image
              src="/logos/navbarlogo.png"
              alt=""
              fill
              className="object-cover"
              sizes="48px"
              priority
            />
          </span>
          <span className="font-serif flex flex-col gap-0 tracking-tight">
            <span className="font-semibold leading-none text-lg text-cream sm:text-xl">
              Brewed
            </span>
            <span className="-mt-0.5 bg-gradient-to-r from-gold via-amber-200 to-gold-dark bg-clip-text text-base font-medium leading-none text-transparent sm:-mt-1 sm:text-lg">
              Awakening
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Primary"
        >
          {navLinks.map(({ href, label }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                className={[
                  "relative rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors",
                  active
                    ? "text-cream"
                    : "text-cream/75 hover:text-cream",
                ].join(" ")}
              >
                {label}
                <span
                  className={[
                    "absolute inset-x-3 -bottom-0.5 h-px rounded-full bg-gradient-to-r from-transparent via-gold to-transparent transition-opacity duration-300",
                    active ? "opacity-100" : "opacity-0 hover:opacity-60",
                  ].join(" ")}
                  aria-hidden
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-br from-gold via-amber-300 to-gold-dark px-5 py-2.5 text-sm font-semibold text-espresso shadow-[0_4px_20px_rgba(197,160,89,0.35)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(197,160,89,0.45)] active:translate-y-0"
          >
            Reserve a Table
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-espresso-light/50 text-cream transition-colors hover:border-gold/40 hover:bg-espresso-light md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="relative block h-4 w-5">
            <span
              className={[
                "absolute left-0 block h-0.5 w-5 rounded-full bg-cream transition-all duration-300",
                open ? "top-1.5 rotate-45" : "top-0.5",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 top-1.5 block h-0.5 w-5 rounded-full bg-cream transition-opacity duration-300",
                open ? "opacity-0" : "opacity-100",
              ].join(" ")}
            />
            <span
              className={[
                "absolute left-0 block h-0.5 w-5 rounded-full bg-cream transition-all duration-300",
                open ? "top-1.5 -rotate-45" : "top-2.5",
              ].join(" ")}
            />
          </span>
        </button>
      </div>

      {mounted &&
        createPortal(
          <div
            id="mobile-nav"
            className={[
              "fixed left-0 right-0 bottom-0 z-[200] flex flex-col bg-espresso transition-[visibility,opacity] duration-300 sm:top-[4.25rem] md:hidden",
              "top-16 overscroll-contain",
              open ? "visible opacity-100" : "invisible opacity-0 pointer-events-none",
            ].join(" ")}
            style={{ WebkitOverflowScrolling: "touch" }}
            aria-hidden={!open}
          >
            <nav
              className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-4 pb-10 pt-6 sm:px-6"
              aria-label="Mobile primary"
            >
              {navLinks.map(({ href, label }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobile}
                    className={[
                      "rounded-xl px-4 py-4 text-lg font-medium tracking-wide transition-colors",
                      active
                        ? "bg-gold/10 text-cream"
                        : "text-cream/85 hover:bg-cream/5 hover:text-cream",
                    ].join(" ")}
                  >
                    {label}
                  </Link>
                );
              })}
              <Link
                href="/contact"
                onClick={closeMobile}
                className="mt-4 shrink-0 rounded-full bg-gradient-to-br from-gold via-amber-300 to-gold-dark px-5 py-3.5 text-center text-base font-semibold text-espresso shadow-[0_4px_20px_rgba(197,160,89,0.35)]"
              >
                Reserve a Table
              </Link>
            </nav>
          </div>,
          document.body,
        )}
    </header>
  );
}
