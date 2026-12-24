import { CatalogueBook } from "@/components/concepts/CatalogueBook";
import { CatalogueBody } from "@/components/concepts/ConceptTwo";
import { BrandOrbit } from "@/components/sections/BrandOrbit";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { BRAND_LOGO } from "@/config/brand";
import { site } from "@/config/site";
import { brochure } from "@/data/concepts";
import { getCataloguePages } from "@/lib/catalogue";

/**
 * Concept 6: Interactive Digital Product Catalogue.
 *
 * Two things change against Home and nothing else: the hero is the range
 * bound as a trade catalogue and turned a leaf at a time, with the headline
 * and the ways in beside it, and the brand section is the makers in orbit
 * around the JIVA mark. Everything between is the Home body from concept 2,
 * so the client compares the two ideas against the design they chose.
 */

export function BrochureHero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-hairline bg-surface pt-28 lg:pt-36">
      <Container className="grid gap-12 pb-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:pb-20">
        <div>
          <Eyebrow>{brochure.eyebrow}</Eyebrow>
          <h1 id="hero-heading" className="mt-5 text-display-xl text-ink">
            {brochure.headingLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-muted">{brochure.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={brochure.ctas.primary.href}>{brochure.ctas.primary.label}</Button>
            <Button href={brochure.ctas.secondary.href} variant="secondary">
              {brochure.ctas.secondary.label}
            </Button>
          </div>
          <p className="mt-10 text-caption text-muted max-lg:hidden">{brochure.hint}</p>
        </div>

        <CatalogueBook
          pages={getCataloguePages()}
          closing={brochure.closing}
          cover={brochure.cover}
          logo={{ ...BRAND_LOGO, alt: `${site.name}, ${site.tagline}` }}
          tagline={`${site.name}. ${site.tagline}`}
        />
      </Container>
    </section>
  );
}

export function ConceptSix() {
  return (
    <>
      <BrochureHero />
      <CatalogueBody brands={<BrandOrbit tone="elevated" />} />
    </>
  );
}
