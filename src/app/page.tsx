import { Footer } from "@/components/layout/Footer";
import { Masthead } from "@/components/layout/Masthead";
import { Hero } from "@/components/home/Hero";
import { HomeMotion } from "@/components/home/HomeMotion";
import { Intro } from "@/components/home/Intro";
import {
  BrandsSection,
  ContactSection,
  DisciplinesSection,
  ExperienceSection,
  ToolkitSection,
} from "@/components/home/Sections";

export default function HomePage() {
  return (
    <div className="site">
      <Intro />
      <Masthead page="home" />
      <main id="top">
        <Hero />
        <BrandsSection />
        <DisciplinesSection />
        <ExperienceSection />
        <ToolkitSection />
        <ContactSection />
      </main>
      <Footer />
      <HomeMotion />
    </div>
  );
}
