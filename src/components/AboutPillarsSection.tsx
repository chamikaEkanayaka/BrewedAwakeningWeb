const pillars = [
  {
    title: "Craft",
    description:
      "We source thoughtfully, dial in daily, and pour drinks we’d proudly serve to family — from espresso to seasonal specials.",
  },
  {
    title: "Community",
    description:
      "Our tables belong to students, neighbors, travelers, and regulars. Quiet corners for focus, open seats for conversation.",
  },
  {
    title: "Care",
    description:
      "Dietary preferences, first-time guests, and everyday rituals — we meet you where you are, with warmth and attention.",
  },
] as const;

export function AboutPillarsSection() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-labelledby="about-pillars-heading"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 translate-x-1/3 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-dark">
            What guides us
          </p>
          <h2
            id="about-pillars-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl md:text-[2.75rem]"
          >
            How we show up
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/75 md:text-lg">
            Three promises that shape how we roast, serve, and welcome you
            through the door.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {pillars.map((item, i) => (
            <li key={item.title}>
              <div className="h-full rounded-2xl border border-espresso/8 bg-white/60 p-7 shadow-[0_16px_40px_rgba(60,42,33,0.06)] ring-1 ring-gold/10 backdrop-blur-sm md:rounded-3xl md:p-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold-dark">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-xl font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-espresso/75 md:text-[0.9375rem]">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
