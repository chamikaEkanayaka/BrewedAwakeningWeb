import type { Metadata } from "next";
import { ContactHero } from "@/components/ContactHero";
import { ContactMainSection } from "@/components/ContactMainSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Visit Brewed Awakening, check our hours, or send a message — directions, phone, and email in one place.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-1 flex-col">
      <ContactHero />
      <ContactMainSection />
    </main>
  );
}
