import Image from "next/image";

const shots = [
  {
    src: "/images/Gal1.png",
    alt: "Coffee and pastries arranged on a table at Brewed Awakening",
  },
  {
    src: "/images/Gal2.png",
    alt: "Guests enjoying drinks in the café",
  },
] as const;

export function AboutGalleryBand() {
  return (
    <section
      className="bg-espresso py-16 md:py-20"
      aria-labelledby="about-gallery-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold/90">
            The atmosphere
          </p>
          <h2
            id="about-gallery-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl"
          >
            Moments around the table
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/75">
            Light, texture, and the small details that make this place feel
            like yours.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 sm:gap-8">
          {shots.map((shot) => (
            <figure
              key={shot.src}
              className="group relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.35)] ring-1 ring-gold/20 md:rounded-3xl"
            >
              <div className="relative aspect-[4/3] w-full sm:aspect-[5/4]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
