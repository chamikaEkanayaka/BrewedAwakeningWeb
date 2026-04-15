import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <section
      className="relative isolate flex min-h-[min(52vh,26rem)] w-full items-center justify-center overflow-hidden sm:min-h-[min(48vh,28rem)] md:min-h-[min(42vh,22rem)]"
      aria-labelledby="about-hero-heading"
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
        <div className="absolute inset-0 bg-espresso/75" aria-hidden />
        <div
          className="absolute inset-0 bg-gradient-to-b from-espresso/55 via-espresso/65 to-espresso/85 md:bg-gradient-to-r md:from-espresso/90 md:via-espresso/70 md:to-espresso/50"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_100%_100%_at_50%_45%,transparent_0%,rgba(28,18,14,0.5)_100%)]"
          aria-hidden
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-24 text-center sm:py-28 md:py-20 md:pt-28">
        <nav
          className="mb-6 text-sm font-medium tracking-wide text-cream/80"
          aria-label="Breadcrumb"
        >
          <ol className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <li>
              <Link
                href="/"
                className="text-cream/90 underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                Home
              </Link>
            </li>
            <li className="text-gold/60" aria-hidden>
              &gt;
            </li>
            <li className="text-cream" aria-current="page">
              About
            </li>
          </ol>
        </nav>

        <h1
          id="about-hero-heading"
          className="font-serif text-4xl font-bold tracking-tight text-cream sm:text-5xl md:text-[2.75rem]"
        >
          About Us
        </h1>
        <p className="mt-3 max-w-lg text-pretty text-base leading-relaxed text-cream/90 md:text-lg">
          Craft, warmth, and community — in every cup and every visit.
        </p>
      </div>
    </section>
  );
}
