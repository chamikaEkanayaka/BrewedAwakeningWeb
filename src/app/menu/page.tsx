import type { Metadata } from "next";
import { CtaBanner } from "@/components/CtaBanner";
import { MenuCategoryTabs } from "@/components/MenuCategoryTabs";
import { MenuHero } from "@/components/MenuHero";
import { MenuSections } from "@/components/MenuSections";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Brewed Awakening’s menu — coffee, food, and treats freshly made every day.",
};

export default function MenuPage() {
  return (
    <main className="flex flex-1 flex-col">
      <MenuHero />
      <MenuCategoryTabs />
      <MenuSections />
      <CtaBanner variant="menu" />
    </main>
  );
}
