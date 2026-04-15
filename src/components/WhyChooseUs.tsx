import type { ReactNode } from "react";

const points: {
  title: string;
  description: string;
  icon: ReactNode;
}[] = [
  {
    title: "Fresh Ingredients",
    description:
      "Seasonal produce, quality dairy, and ingredients we’d serve at our own table.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden>
        <path
          d="M12 3c-2.5 3-4 6.2-4 9.5a4 4 0 008 0c0-3.3-1.5-6.5-4-9.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M8 17c0 2 2 4 4 4s4-2 4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Cozy Atmosphere",
    description:
      "Soft light, warm wood, and seating made for long chats and quiet reads.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden>
        <path
          d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1v-9.5z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 21v-6h6v6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Expert Baristas",
    description:
      "Dialled-in espresso, thoughtful milk texture, and drinks made to order.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden>
        <path
          d="M6 8h12v4a4 4 0 01-4 4h-1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6 8V6a2 2 0 012-2h8a2 2 0 012 2v2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M9 20h6M12 16v4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Vegan Friendly",
    description:
      "Plant-based milks, clearly marked options, and flavors that everyone can enjoy.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden>
        <path
          d="M12 3c-1.5 2.5-3 5.5-3 9a5 5 0 1010 0c0-3.5-1.5-6.5-3-9z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M12 12v9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export function WhyChooseUs() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-labelledby="why-choose-heading"
    >
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,48rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-gold/40 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-64 w-64 translate-x-1/3 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-48 w-48 -translate-x-1/3 rounded-full bg-espresso/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-dark">
            Why visit
          </p>
          <h2
            id="why-choose-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl md:text-[2.75rem]"
          >
            Why Choose Us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/75 md:text-lg">
            Small details add up — from what we pour to how it feels to walk
            through the door.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {points.map((item) => (
            <li key={item.title}>
              <div className="group relative h-full rounded-2xl border border-espresso/8 bg-white/60 p-6 shadow-[0_16px_40px_rgba(60,42,33,0.06)] ring-1 ring-gold/10 backdrop-blur-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-gold/25 hover:shadow-[0_22px_50px_rgba(60,42,33,0.1)] md:rounded-3xl md:p-7">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/25 via-amber-100/40 to-gold-dark/20 text-espresso shadow-inner ring-1 ring-gold/30 transition duration-300 group-hover:from-gold/35 group-hover:to-gold-dark/25">
                  {item.icon}
                </div>
                <h3 className="mt-5 font-serif text-lg font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/72">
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
