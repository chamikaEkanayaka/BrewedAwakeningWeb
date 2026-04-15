import type { Metadata } from "next";
import { AboutGalleryBand } from "@/components/AboutGalleryBand";
import { AboutHero } from "@/components/AboutHero";
import { AboutPillarsSection } from "@/components/AboutPillarsSection";
import { AboutQuoteSection } from "@/components/AboutQuoteSection";
import { AboutStorySection } from "@/components/AboutStorySection";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Brewed Awakening — our story, values, and the warm café experience we create every day.",
};

export default function AboutPage() {
  return (
    <main className="flex flex-1 flex-col">
      <AboutHero />
      <AboutStorySection />
      <AboutQuoteSection />
      <AboutPillarsSection />
      <AboutGalleryBand />
      <CtaBanner />
    </main>
  );
}
