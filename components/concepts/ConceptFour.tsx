import Image from "next/image";

import { ProductCard } from "@/components/cards/ProductCard";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { ContactSection } from "@/components/home/ContactSection";
import { HeroVideo } from "@/components/home/HeroVideo";
import { BrandWall } from "@/components/sections/BrandWall";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { heroFilm, outdoor } from "@/data/concepts";
import { aboutContent, sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";
import { getProductTiles } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

/**
 * Concept 4: Outdoor and Garden Lifestyle.
 *
 * Places before products. The page opens on the headline over a warm ground
 * with the film set below it like a photograph in an album, then walks
 * through the gardens the range is bought for, each a full photograph with a
 * short caption. Products come as a horizontal shelf the reader scrolls
 * through, the company is told over its own photograph, and the warm surface
 * carries through to the enquiry. Nothing is dark; the palette is the lawn's.
 */

export function OutdoorHero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-surface-warm pt-28 lg:pt-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div>
            <Eyebrow>{outdoor.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-5 text-display-2xl text-ink">
              {outdoor.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
          </div>
          <div>
            <p className="text-body-lg text-body">{outdoor.body}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href={outdoor.ctas.primary.href}>{outdoor.ctas.primary.label}</Button>
              <Button href={outdoor.ctas.secondary.href} variant="secondary">
                {outdoor.ctas.secondary.label}
              </Button>
            </div>
          </div>
        </div>
        <HeroVideo src={heroFilm.src} poster={heroFilm.poster} className="relative mt-12 aspect-[4/3] overflow-hidden rounded-lg bg-surface-soft sm:aspect-[16/9] lg:aspect-[21/9]" />
      </Container>
    </section>
  );
}

function Places() {
  const { eyebrow, heading, items } = outdoor.places;
  return (
    <Section id="places" tone="warm" labelledBy="places-heading" size="none" className="pb-20 pt-6 lg:pb-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="places-heading" eyebrow={eyebrow} title={heading} />
        </Reveal>
        <Reveal as="ul" stagger={0.08} className="mt-10 grid gap-8 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title} className={i === 1 ? "lg:mt-16" : ""}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-soft">
                <Image src={item.image.src} alt={item.image.alt} fill sizes="(max-width: 1127px) 100vw, 33vw" className="object-cover" />
              </div>
              <h3 className="mt-5 text-title-lg text-ink">{item.title}</h3>
              <p className="mt-2 text-body-sm text-muted">{item.body}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function QualityLine() {
  return (
    <Section id="quality" tone="canvas" labelledBy="quality-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="quality-heading" eyebrow="Quality tools" title="Chosen for a Full Season Outdoors" />
        </Reveal>
        <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li key={b.index} className="border-l-2 border-brand pl-5">
              <h3 className="text-title-md text-ink">{b.title}</h3>
              <p className="mt-2 text-body-sm text-muted">{b.description}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function Shelf({ id, group, tone }: { id: string; group: "hand" | "machinery"; tone: "warm" | "canvas" }) {
  const copy = group === "hand" ? sectionCopy.products : sectionCopy.machinery;
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-heading`} className="overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading id={`${id}-heading`} eyebrow={copy.eyebrow} title={copy.heading} description={copy.body} action={<ArrowLink href={copy.cta.href}>{copy.cta.label}</ArrowLink>} />
        </Reveal>
      </Container>
      <Container className="mt-10">
        <ul className="-mx-4 flex snap-x gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0 [scrollbar-width:thin]">
          {getProductTiles(group).map(({ category, image, altImage }) => (
            <li key={category.slug} className="flex w-[78%] shrink-0 snap-start sm:w-[44%] lg:w-[30%]">
              <ProductCard
                href={routes.productCategory(category.slug)}
                title={category.title}
                description={category.description}
                image={image}
                altImage={altImage}
                sizes="(max-width: 743px) 80vw, (max-width: 1127px) 45vw, 30vw"
                fallback={<p className="mt-auto font-heading text-title-lg text-muted-soft">{category.shortTitle}</p>}
                cta="View"
              />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

function AboutOverPhoto() {
  const { eyebrow, heading, paragraphs, cta, image } = aboutContent;
  return (
    <Section id="about" tone="canvas" labelledBy="about-heading" size="none">
      <Container className="py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-soft">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1127px) 100vw, 55vw" className="object-cover" />
          </Reveal>
          <Reveal delay={0.06} className="self-center">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id="about-heading" className="mt-5 text-display-md text-ink">
              {heading}
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-body-md text-body">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ArrowLink href={cta.href} className="mt-8">
              {cta.label}
            </ArrowLink>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function Offer() {
  return (
    <Section id="solutions" tone="warm" labelledBy="solutions-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="solutions-heading" eyebrow={sectionCopy.solutions.eyebrow} title={sectionCopy.solutions.heading} description={sectionCopy.solutions.body} />
        </Reveal>
        <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((s) => (
            <li key={s.slug} className="flex">
              <SolutionCard solution={s} />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function Voices() {
  return (
    <Section id="testimonials" tone="canvas" labelledBy="testimonials-heading">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="testimonials-heading" eyebrow={sectionCopy.testimonials.eyebrow} title={sectionCopy.testimonials.heading} description={sectionCopy.testimonials.body} />
        </Reveal>
        <Reveal as="ul" stagger={0.05} className="grid gap-x-10 sm:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name} className="border-t border-hairline py-6">
              <blockquote className="font-heading text-title-lg font-semibold text-ink">“{t.quote}”</blockquote>
              <p className="mt-3 text-caption text-muted">
                {t.name}, {t.source}
              </p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

export function ConceptFour() {
  return (
    <>
      <OutdoorHero />
      <Places />
      <QualityLine />
      <Shelf id="products" group="hand" tone="warm" />
      <AboutOverPhoto />
      <Shelf id="machinery" group="machinery" tone="warm" />
      <BrandWall tone="surface" />
      <Offer />
      <Voices />
      <ContactSection />
    </>
  );
}
