import type { MenuItemRow } from "@/lib/menuItems";

type MenuItemTableProps = {
  items: readonly MenuItemRow[];
  labelledBy: string;
};

export function MenuItemTable({ items, labelledBy }: MenuItemTableProps) {
  if (items.length === 0) return null;

  return (
    <div className="mt-8">
      {/* Stacked cards — mobile */}
      <ul
        className="space-y-3 md:hidden"
        aria-labelledby={labelledBy}
      >
        {items.map((item) => (
          <li
            key={item.name}
            className="rounded-2xl border border-gold/20 bg-cream/60 px-4 py-4 shadow-sm ring-1 ring-espresso/5"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-semibold text-espresso">{item.name}</p>
              <p className="shrink-0 tabular-nums text-sm font-semibold text-gold-dark">
                {item.price}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-espresso/75">
              {item.description}
            </p>
          </li>
        ))}
      </ul>

      {/* Table — md+ */}
      <div className="hidden md:block">
        <div className="overflow-x-auto rounded-2xl border border-gold/25 bg-cream/50 shadow-[0_4px_24px_rgba(60,42,33,0.06)] ring-1 ring-espresso/5">
          <table
            className="w-full min-w-[36rem] border-collapse text-left text-[0.9375rem]"
            aria-labelledby={labelledBy}
          >
            <thead>
              <tr className="border-b border-gold/25 bg-espresso/[0.06]">
                <th
                  scope="col"
                  className="px-5 py-3.5 font-semibold tracking-wide text-espresso"
                >
                  Item
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 font-semibold tracking-wide text-espresso"
                >
                  Description
                </th>
                <th
                  scope="col"
                  className="px-5 py-3.5 text-right font-semibold tracking-wide text-espresso"
                >
                  Price
                </th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.name}
                  className="border-b border-espresso/8 transition-colors last:border-b-0 hover:bg-cream/80"
                >
                  <th
                    scope="row"
                    className="px-5 py-4 align-top font-medium text-espresso"
                  >
                    {item.name}
                  </th>
                  <td className="px-5 py-4 align-top text-espresso/80">
                    {item.description}
                  </td>
                  <td className="px-5 py-4 align-top text-right tabular-nums font-semibold text-gold-dark">
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
