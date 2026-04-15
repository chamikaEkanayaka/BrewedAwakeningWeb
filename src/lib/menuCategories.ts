export type MenuCategory = {
  id: string;
  icon: string;
  label: string;
};

/** Navbar + sticky tabs; keep in sync with `scroll-mt-[8rem]` on menu sections */
export const MENU_SCROLL_MARGIN_REM = 8;

export const MENU_CATEGORIES: readonly MenuCategory[] = [
  { id: "coffee-espresso", icon: "☕", label: "Coffee & Espresso" },
  { id: "cold-drinks", icon: "🧋", label: "Cold Drinks" },
  { id: "pastries-bakery", icon: "🥐", label: "Pastries & Bakery" },
  { id: "light-meals", icon: "🥗", label: "Light Meals" },
  { id: "vegan-options", icon: "🌱", label: "Vegan Options" },
] as const;
