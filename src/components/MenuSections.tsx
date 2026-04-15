import { MENU_CATEGORIES } from "@/lib/menuCategories";
import { MENU_ITEMS_BY_CATEGORY } from "@/lib/menuItems";
import { MenuItemTable } from "@/components/MenuItemTable";

export function MenuSections() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      {MENU_CATEGORIES.map(({ id, icon, label }) => {
        const items = MENU_ITEMS_BY_CATEGORY[id] ?? [];
        const headingId = `${id}-heading`;

        return (
          <section
            key={id}
            id={id}
            className="scroll-mt-[8rem] border-b border-espresso/10 py-14 last:border-b-0 last:pb-8"
            aria-labelledby={headingId}
          >
            <h2
              id={headingId}
              className="flex flex-wrap items-center gap-3 font-serif text-2xl font-semibold tracking-tight text-espresso sm:text-3xl"
            >
              <span aria-hidden className="select-none text-3xl sm:text-[2rem]">
                {icon}
              </span>
              {label}
            </h2>
            <MenuItemTable items={items} labelledBy={headingId} />
          </section>
        );
      })}
    </div>
  );
}
