import { AboutSection } from "@/components/home/AboutSection";
import { CategoryRail } from "@/components/home/CategoryRail";
import { CinematicHero } from "@/components/home/CinematicHero";
import { SolutionsPreview, Testimonials } from "@/components/home/collections";
import { ContactSection } from "@/components/home/ContactSection";
import { FeatureBand } from "@/components/home/FeatureBand";
import { HandToolsShowcase, MachineryShowcase } from "@/components/home/ProductShowcase";
import { QualityTools } from "@/components/home/QualityTools";
import { BrandWall } from "@/components/sections/BrandWall";

/**
 * Home, in the client's order: hero, quality tools, products, about, power and
 * garden machinery, brands, what we offer, testimonials, contact. The icon-led
 * feature band from the December 2026 feedback sits between about and the
 * machinery.
 *
 * The surfaces alternate down the page and are set here, through each
 * section's tone, so the rhythm is auditable in one place:
 *
 *   hero       film on near-black
 *   rail       white
 *   quality    light grey
 *   products   white
 *   about      light grey
 *   feature    white
 *   machinery  light grey, the range on a white panel
 *   brands     white
 *   offer      pale green tint
 *   reviews    white
 *   contact    light grey
 *
 * Neighbours never share a surface. There is no dark band in the body: the
 * client turned one down on 25 December 2026.
 */
export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <CategoryRail />
      <QualityTools />
      <HandToolsShowcase />
      <AboutSection />
      <FeatureBand />
      <MachineryShowcase />
      <BrandWall />
      <SolutionsPreview />
      <Testimonials />
      <ContactSection />
    </>
  );
}
