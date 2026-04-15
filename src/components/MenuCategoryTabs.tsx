"use client";

import { useEffect, useState } from "react";
import {
  MENU_CATEGORIES,
  MENU_SCROLL_MARGIN_REM,
} from "@/lib/menuCategories";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const smooth =
    typeof window !== "undefined" &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

function remToPx(rem: number) {
  if (typeof document === "undefined") return rem * 16;
  const fs = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return rem * (Number.isFinite(fs) ? fs : 16);
}

export function MenuCategoryTabs() {
  const [activeId, setActiveId] = useState<string>(MENU_CATEGORIES[0].id);

  useEffect(() => {
    const updateActive = () => {
      const marginPx = remToPx(MENU_SCROLL_MARGIN_REM);
      const pos = window.scrollY + marginPx + 1;

      let current = MENU_CATEGORIES[0].id;
      for (const c of MENU_CATEGORIES) {
        const el = document.getElementById(c.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= pos) current = c.id;
      }
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  return (
    <div
      className="sticky top-16 z-30 border-b border-gold/20 bg-cream/95 shadow-[0_8px_24px_rgba(60,42,33,0.08)] backdrop-blur-md sm:top-[4.25rem]"
      role="navigation"
      aria-label="Menu categories"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul
          className="flex gap-2 overflow-x-auto py-3.5 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:justify-center sm:gap-3 sm:overflow-visible sm:py-4 [&::-webkit-scrollbar]:hidden"
        >
          {MENU_CATEGORIES.map(({ id, icon, label }) => {
            const active = activeId === id;
            return (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToSection(id)}
                  className={[
                    "inline-flex min-h-[2.75rem] items-center gap-2 rounded-full border px-3.5 py-2 text-left text-sm font-medium transition-[background-color,border-color,color,box-shadow] sm:min-h-0 sm:px-4 sm:py-2.5 sm:text-[0.9375rem]",
                    active
                      ? "border-gold/50 bg-espresso text-cream shadow-[0_4px_16px_rgba(60,42,33,0.2)]"
                      : "border-gold/20 bg-cream/80 text-espresso hover:border-gold/40 hover:bg-cream",
                  ].join(" ")}
                  aria-current={active ? "true" : undefined}
                >
                  <span className="text-base leading-none" aria-hidden>
                    {icon}
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
