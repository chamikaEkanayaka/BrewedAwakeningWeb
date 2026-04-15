import Image from "next/image";

const photos = [
  { src: "/images/Gal1.png", alt: "Sunlit seating and tables at Brewed Awakening" },
  { src: "/images/Gal2.png", alt: "Coffee bar and warm interior lighting" },
  { src: "/images/Gal3.png", alt: "Guests enjoying drinks in the café" },
  { src: "/images/Gal4.png", alt: "Detail of coffee and pastries on the counter" },
  { src: "/images/Gal5.png", alt: "Cozy corner with plants and soft light" },
  { src: "/images/Gal6.png", alt: "Evening ambiance inside the café" },
] as const;

export function GalleryStrip() {
  return (
    <section
      className="relative overflow-hidden bg-cream py-20 md:py-28"
      aria-labelledby="gallery-heading"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-24 h-40 w-[min(90%,40rem)] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-dark">
            Gallery
          </p>
          <h2
            id="gallery-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl md:text-[2.75rem]"
          >
            A glimpse inside
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/75 md:text-lg">
            Wood, light, steam, and the small moments that make this place feel
            like home.
          </p>
        </div>

        {/* Mobile / tablet: horizontal strip with snap */}
        <div className="relative mt-12 lg:mt-14">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cream to-transparent lg:hidden"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-cream to-transparent lg:hidden"
            aria-hidden
          />

          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pl-1 pr-1 pt-1 [scrollbar-width:none] md:gap-5 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0 lg:pl-0 lg:pr-0 lg:pt-0 [&::-webkit-scrollbar]:hidden">
            {photos.map((photo, i) => (
              <li
                key={photo.src}
                className={[
                  "snap-center shrink-0 first:pl-4 last:pr-4 lg:first:pl-0 lg:last:pr-0",
                  "w-[min(78vw,17.5rem)] md:w-[min(42vw,20rem)] lg:w-auto",
                ].join(" ")}
              >
                <div
                  className={[
                    "group relative overflow-hidden rounded-2xl bg-espresso/10 shadow-[0_18px_45px_rgba(60,42,33,0.12)] ring-1 ring-espresso/10 transition-[transform,box-shadow,ring-color] duration-500 hover:-translate-y-1 hover:shadow-[0_26px_55px_rgba(60,42,33,0.18)] hover:ring-gold/30 md:rounded-3xl",
                    i % 3 === 1 ? "lg:translate-y-3" : "",
                    i % 3 === 0 ? "lg:-rotate-[0.35deg]" : "",
                    i % 3 === 2 ? "lg:rotate-[0.35deg]" : "",
                  ].join(" ")}
                >
                  <div className="relative aspect-[4/5] w-full sm:aspect-[3/4] lg:aspect-[5/6]">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 1024px) 78vw, 33vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-espresso/5 opacity-60 transition duration-500 group-hover:opacity-40"
                      aria-hidden
                    />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
