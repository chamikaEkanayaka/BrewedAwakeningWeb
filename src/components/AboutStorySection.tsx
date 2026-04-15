import Image from "next/image";

export function AboutStorySection() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-labelledby="about-story-heading"
    >
      <div
        className="pointer-events-none absolute -left-1/4 top-0 h-[420px] w-[70%] rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-1/4 bottom-0 h-[380px] w-[60%] rounded-full bg-espresso/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-12">
        <div className="order-2 flex flex-col justify-center lg:order-1">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-dark">
            Our story
          </p>
          <h2
            id="about-story-heading"
            className="mt-4 font-serif text-3xl font-semibold leading-tight text-espresso sm:text-4xl"
          >
            A corner of calm in the heart of the city
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-espresso/80 sm:text-lg">
            <p>
              We opened Brewed Awakening as a place to slow down — where coffee
              is crafted with care, plates are meant for sharing, and every visit
              feels like coming home. Warm wood, soft light, and a seat saved
              for you.
            </p>
            <p>
              Our team treats the bar like a kitchen: dialled-in espresso,
              seasonal ingredients, and recipes we refine until they&apos;re
              worth lingering over. Whether you&apos;re here for a quick flat
              white or a long afternoon with friends, we want you to leave
              feeling a little more grounded than when you arrived.
            </p>
            <p>
              Thank you for letting us be part of your mornings, meetings, and
              milestones. This space is yours as much as it is ours.
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/25 via-transparent to-gold-dark/20 blur-sm md:-inset-4"
              aria-hidden
            />
            <figure className="relative overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(60,42,33,0.22)] ring-1 ring-espresso/10 md:rounded-3xl">
              <div className="relative aspect-[4/3] w-full sm:aspect-[5/4] lg:aspect-[4/5]">
                <Image
                  src="/images/AboutSide.jpg"
                  alt="Warm interior of Brewed Awakening café"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <figcaption className="sr-only">
                Interior seating and warm lighting at Brewed Awakening
              </figcaption>
            </figure>
            <div
              className="pointer-events-none absolute -bottom-4 -right-4 h-24 w-24 rounded-full border border-gold/30 md:-bottom-6 md:-right-6 md:h-32 md:w-32"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -left-3 top-8 h-14 w-14 rounded-2xl border border-gold/25 bg-cream/40 backdrop-blur-sm md:-left-5 md:top-12"
              aria-hidden
            />
          </div>
        </div>
      </div>
    </section>
  );
}
