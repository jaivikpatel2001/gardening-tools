import { AboutSection } from "@/components/home/AboutSection";
import { SolutionsPreview, Testimonials } from "@/components/home/collections";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { ProductShowcase } from "@/components/home/ProductShowcase";
import { QualityTools } from "@/components/home/QualityTools";
import { BrandWall } from "@/components/sections/BrandWall";
import { enforcePageVisibility } from "@/lib/page-guard";

/**
 * Home page, in the order the client set in the December 2026 brief:
 *
 *   1. Hero                      5. Power & garden machinery
 *   2. Quality tools             6. What we offer (with the brand wall before it)
 *   3. Products                  7. Testimonials
 *   4. About us                  8. Contact
 *
 * Surfaces alternate white and light grey down the page, and there is no deep
 * band in the body: the dark footer is the only one. Every photograph is the
 * client's own.
 */
export default function HomePage() {
  enforcePageVisibility("home");

  return (
    <>
      <Hero />
      <QualityTools />
      <ProductShowcase group="hand" />
      <AboutSection />
      <ProductShowcase group="machinery" />
      <BrandWall tone="elevated" />
      <SolutionsPreview />
      <Testimonials />
      <ContactSection />
    </>
  );
}
