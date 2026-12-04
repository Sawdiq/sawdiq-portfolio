import { DesignPrinciples } from "@/components/DesignPrinciples";
import { ExperienceSection } from "@/components/ExperienceSection";
import { FeaturedWork } from "@/components/FeaturedWork";
import { FooterContact } from "@/components/FooterContact";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:border focus:border-border-hover focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-card"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        <Hero />
        <FeaturedWork />
        <DesignPrinciples />
        <ExperienceSection />
        <SkillsSection />
      </main>

      <FooterContact />
    </div>
  );
}
