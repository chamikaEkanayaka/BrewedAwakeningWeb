import Image from "next/image";
import Link from "next/link";

const favorites = [
  {
    image: "/images/fav1.png",
    name: "Signature Latte",
    description:
      "Double espresso, silky microfoam, and a whisper of house vanilla — our daily ritual.",
    price: "$5.50",
  },
  {
    image: "/images/fav2.png",
    name: "Flat White",
    description:
      "Bold ristretto meets velvety milk in a small cup built for slow sipping.",
    price: "$5.25",
  },
  {
    image: "/images/fav3.png",
    name: "Sunrise Avocado Toast",
    description:
      "Sourdough, smashed avocado, cherry tomatoes, feta, and a touch of chili.",
    price: "$12.50",
  },
  {
    image: "/images/fav4.png",
    name: "Seasonal Breakfast Bowl",
    description:
      "Thick yogurt, fresh fruit, toasted granola, and local honey drizzle.",
    price: "$10.00",
  },
  {
    image: "/images/fav5.png",
    name: "Cold Brew Float",
    description:
      "Slow-steeped cold brew poured over vanilla ice cream — dessert in a glass.",
    price: "$6.75",
  },
  {
    image: "/images/fav6.png",
    name: "Almond Croissant",
    description:
      "Buttery layers, toasted almonds, and just enough sweetness for the morning.",
    price: "$4.50",
  },
] as const;

export function FeaturedMenu() {
  return (
    <section
      className="relative overflow-hidden bg-espresso py-20 md:py-28"
      aria-labelledby="featured-menu-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 30%, rgba(242,232,213,0.9) 0, transparent 45%), radial-gradient(circle at 80% 70%, rgba(197,160,89,0.5) 0, transparent 40%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-cream/5 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold/90">
            Menu highlights
          </p>
          <h2
            id="featured-menu-heading"
            className="mt-4 font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl md:text-[2.75rem]"
          >
            Our Favorites
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/70 md:text-lg">
            A handful of plates and pours we&apos;re proud to serve — crafted
            with the same care, every day.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {favorites.map((item) => (
            <li key={item.name}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-cream shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-1 ring-gold/25 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(0,0,0,0.35)] md:rounded-3xl">
                <div className="relative aspect-[4/3] overflow-hidden bg-espresso/10">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/25 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-espresso">
                      {item.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-espresso/5 px-3 py-1 text-sm font-semibold tabular-nums text-gold-dark ring-1 ring-gold/25">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso/72">
                    {item.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-14 flex justify-center md:mt-16">
          <Link
            href="/menu"
            className="inline-flex min-h-[3.25rem] items-center justify-center rounded-full bg-gradient-to-br from-gold via-amber-200 to-gold-dark px-10 py-3.5 text-base font-semibold text-espresso shadow-[0_10px_36px_rgba(197,160,89,0.35)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_14px_44px_rgba(197,160,89,0.45)] active:translate-y-0"
          >
            View Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}
