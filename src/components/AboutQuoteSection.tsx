export function AboutQuoteSection() {
  return (
    <section
      className="relative overflow-hidden bg-espresso py-16 md:py-20"
      aria-labelledby="about-quote-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 40%, rgba(197,160,89,0.5) 0, transparent 45%), radial-gradient(circle at 70% 60%, rgba(242,232,213,0.35) 0, transparent 40%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-12">
        <h2 id="about-quote-heading" className="sr-only">
          What we believe
        </h2>
        <blockquote className="font-serif text-2xl font-medium leading-snug tracking-tight text-cream sm:text-3xl md:text-[2rem] md:leading-snug">
          <span className="text-gold/90" aria-hidden>
            &ldquo;
          </span>
          Coffee is our craft. Hospitality is our heart.
          <span className="text-gold/90" aria-hidden>
            &rdquo;
          </span>
        </blockquote>
        <p className="mt-6 text-sm font-medium uppercase tracking-[0.3em] text-gold/85">
          Brewed Awakening
        </p>
      </div>
    </section>
  );
}
