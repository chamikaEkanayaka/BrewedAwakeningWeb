function Stars({ value }: { value: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className={
            i < value ? "h-5 w-5 text-gold" : "h-5 w-5 text-espresso/15"
          }
          aria-hidden
        >
          <path
            fill="currentColor"
            d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9 4.8 17.6l1-5.8-4.3-4.1 5.9-.9L10 1.5z"
          />
        </svg>
      ))}
    </div>
  );
}

const reviews = [
  {
    name: "Maya Chen",
    rating: 5,
    quote:
      "The flat white is flawless — and the morning light in here makes every visit feel like a mini vacation.",
  },
  {
    name: "Jordan Ellis",
    rating: 5,
    quote:
      "We’ve made this our weekend spot. The food is fresh, the staff remembers your name, and it never feels rushed.",
  },
  {
    name: "Priya Nandakumar",
    rating: 5,
    quote:
      "Finally a café that takes plant-based options seriously. Incredible flavors without the compromise.",
  },
] as const;

export function Testimonials() {
  return (
    <section
      className="relative overflow-hidden bg-espresso py-20 md:py-28"
      aria-labelledby="testimonials-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 30% 20%, rgba(242,232,213,0.9) 0, transparent 50%), radial-gradient(circle at 70% 80%, rgba(197,160,89,0.6) 0, transparent 45%)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold/90">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-[2.75rem]"
          >
            What our guests say
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/70 md:text-lg">
            Real words from people who’ve pulled up a chair and stayed a while.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
          {reviews.map((review) => (
            <li key={review.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-cream/10 bg-cream/[0.07] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.2)] backdrop-blur-sm transition-[transform,border-color,background-color] duration-300 hover:-translate-y-0.5 hover:border-gold/25 hover:bg-cream/[0.1] md:rounded-3xl md:p-7">
                <Stars value={review.rating} />
                <blockquote className="mt-5 flex-1">
                  <p className="text-[0.95rem] leading-relaxed text-cream/92 md:text-base">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-cream/10 pt-5">
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold/35 to-gold-dark/30 text-sm font-semibold text-espresso ring-1 ring-gold/35"
                    aria-hidden
                  >
                    {review.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="font-semibold text-cream">{review.name}</p>
                    <p className="text-xs text-cream/55">Verified guest</p>
                  </div>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
