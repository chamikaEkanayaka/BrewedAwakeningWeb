import Image from "next/image";
import Link from "next/link";

const headingClassName =
  "max-w-3xl font-serif text-[1.85rem] font-semibold leading-[1.12] tracking-tight text-cream sm:text-4xl md:text-5xl lg:text-[3.25rem] lg:leading-[1.08]";

type CtaBannerProps = {
  /** `"menu"` — Section 8 copy; default — home page */
  variant?: "default" | "menu";
};

export function CtaBanner({ variant = "default" }: CtaBannerProps) {
  const isMenu = variant === "menu";
  const headingId = isMenu ? "menu-cta-banner-heading" : "cta-banner-heading";

  return (
    <section
      className="relative bg-cream py-16 md:py-24"
      aria-labelledby={headingId}
    >
      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="relative overflow-hidden rounded-[2rem] shadow-[0_28px_80px_rgba(28,18,14,0.35)] ring-1 ring-gold/25 md:rounded-[2.25rem]">
          <div className="absolute inset-0">
            <Image
              src="/images/CtaBnrImg.png"
              alt=""
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1152px"
            />
            {/* Warm overlays for legibility */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/78 to-espresso/55"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_70%_40%,rgba(197,160,89,0.22),transparent_55%)]"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-espresso/30"
              aria-hidden
            />
          </div>

          <div className="relative z-10 flex flex-col items-center px-8 py-16 text-center sm:px-12 md:py-20 lg:px-16 lg:py-24">
            {!isMenu && (
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gold/95">
                Visit us
              </p>
            )}
            <h2
              id={headingId}
              className={isMenu ? headingClassName : `mt-5 ${headingClassName}`}
            >
              {isMenu ? (
                <>Can&apos;t Decide? Come In and Let Us Surprise You</>
              ) : (
                <>
                  Come In.{" "}
                  <span className="text-cream/95">Sit Down.</span>{" "}
                  <span className="bg-gradient-to-r from-gold via-amber-100 to-gold bg-clip-text text-transparent">
                    Feel at Home.
                  </span>
                </>
              )}
            </h2>
            {!isMenu && (
              <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/80 md:text-lg">
                Save a spot for brunch, a coffee date, or a slow afternoon —
                we&apos;ll have the chairs ready.
              </p>
            )}
            <div className="mt-10">
              <Link
                href="/contact"
                className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full bg-gradient-to-br from-gold via-amber-200 to-gold-dark px-10 py-3.5 text-base font-semibold text-espresso shadow-[0_10px_40px_rgba(197,160,89,0.4)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_14px_48px_rgba(197,160,89,0.5)] active:translate-y-0"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-3 rounded-[1.65rem] border border-cream/10 md:inset-4 md:rounded-[1.85rem]"
            aria-hidden
          />
        </div>
      </div>
    </section>
  );
}
