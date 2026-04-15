import { AboutSnippet } from "@/components/AboutSnippet";
import { CtaBanner } from "@/components/CtaBanner";
import { FeaturedMenu } from "@/components/FeaturedMenu";
import { GalleryStrip } from "@/components/GalleryStrip";
import { Hero } from "@/components/Hero";
import { Testimonials } from "@/components/Testimonials";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <main id="home" className="flex flex-1 flex-col">
      <Hero />
      <AboutSnippet />
      <FeaturedMenu />
      <WhyChooseUs />
      <Testimonials />
      <GalleryStrip />
      <CtaBanner />
    </main>
  );
}
