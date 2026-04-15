import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section
      className="relative isolate flex min-h-[100dvh] w-full items-end justify-center overflow-hidden md:items-center"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0">
        <Image
          src="/images/HeroBackground.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Depth + readability */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/45 to-espresso/25 md:bg-gradient-to-r md:from-espresso/95 md:via-espresso/50 md:to-espresso/15"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_40%,transparent_0%,rgba(28,18,14,0.55)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(60,42,33,0.25)_45%,rgba(28,18,14,0.75)_100%)] md:bg-[linear-gradient(90deg,rgba(28,18,14,0.88)_0%,rgba(28,18,14,0.35)_48%,transparent_78%)]"
          aria-hidden
        />
      </div>

      {/* Decorative frame */}
      <div
        className="pointer-events-none absolute inset-4 rounded-2xl border border-gold/15 md:inset-6 md:rounded-3xl lg:inset-10"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col px-6 pb-20 pt-28 text-center md:px-10 md:pb-28 md:pt-32 md:text-left lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-gold/90 md:text-sm">
          Brewed Awakening
        </p>
        <h1
          id="hero-heading"
          className="mt-5 max-w-4xl font-serif text-[2.35rem] font-semibold leading-[1.08] tracking-tight text-cream sm:text-5xl md:text-6xl lg:text-[3.5rem] lg:leading-[1.05]"
        >
          Where Every Sip{" "}
          <span className="bg-gradient-to-r from-gold via-amber-100 to-gold bg-clip-text text-transparent">
            Tells a Story
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream/90 md:mt-8 md:text-lg md:leading-relaxed">
          Slow mornings, soft light through the windows, and the hum of the
          espresso machine — a place to gather, unwind, and savor flavors made
          with heart. Come for the coffee; stay for the company.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:mt-12 sm:flex-row sm:items-center sm:justify-center md:justify-start">
          <Link
            href="/menu"
            className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full bg-gradient-to-br from-gold via-amber-200 to-gold-dark px-8 py-3.5 text-base font-semibold text-espresso shadow-[0_8px_32px_rgba(197,160,89,0.35)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(197,160,89,0.45)] active:translate-y-0"
          >
            Explore Menu
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full border border-cream/25 bg-cream/5 px-8 py-3.5 text-base font-semibold text-cream backdrop-blur-sm transition-[background-color,border-color,transform] hover:border-gold/40 hover:bg-cream/10"
          >
            Find Us
          </Link>
        </div>
      </div>
    </section>
  );
}
