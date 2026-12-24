import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ProductCard } from "@/components/cards/ProductCard";
import { SolutionCard } from "@/components/cards/SolutionCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { ContactSection } from "@/components/home/ContactSection";
import { BrandWall } from "@/components/sections/BrandWall";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { catalogue } from "@/data/concepts";
import { aboutContent, qualityContent, sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";
import { getProductTiles, getRangeCounts, topLevelProducts } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { ProductGroupId } from "@/types/content";

/**
 * Concept 2: Premium Industrial Catalogue.
 *
 * The structure is the design. A product photograph and the category index
 * share the opening, a category rail runs straight under it so the whole
 * range is one click from the top of the page, and every section after that
 * is a ruled grid: four quality points, product tiles with a second
 * photograph on hover, applications as plain tiles, facts as a table.
 * Light grey and white, black type, green only on actions.
 */

export function CatalogueHero() {
  const products = topLevelProducts();
  const counts = getRangeCounts();
  const { feature } = catalogue;

  return (
    <section aria-labelledby="hero-heading" className="border-b border-hairline bg-canvas pt-28 lg:pt-36">
      <Container className="grid gap-12 pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16 lg:pb-20">
        <div className="flex flex-col justify-between gap-10">
          <div>
            <Eyebrow>{catalogue.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-5 text-display-xl text-ink">
              {catalogue.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-muted">{catalogue.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={catalogue.ctas.primary.href}>{catalogue.ctas.primary.label}</Button>
              <Button href={catalogue.ctas.secondary.href} variant="secondary">
                {catalogue.ctas.secondary.label}
              </Button>
            </div>
          </div>

          <div>
            <p className="text-eyebrow uppercase text-muted">
              {catalogue.browse}, {counts.categories} categories
            </p>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {products.map((p) => (
                <li key={p.slug} className="border-t border-hairline">
                  <Link href={routes.productCategory(p.slug)} className="group flex items-baseline justify-between gap-4 py-2.5 text-body-sm text-ink hover:text-brand">
                    <span>{p.shortTitle}</span>
                    <span className="text-caption text-muted-soft transition-[translate] duration-200 group-hover:translate-x-0.5">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-white lg:aspect-auto lg:min-h-[36rem]">
          <Image src={feature.image.src} alt={feature.image.alt} fill preload sizes="(max-width: 1127px) 100vw, 46vw" className="object-cover" />
          <p className="photo-chip absolute left-4 top-4">{feature.label}</p>
          <p className="scrim-caption absolute inset-x-0 bottom-0 px-6 pb-5 pt-16 text-body-sm text-white/90">{feature.note}</p>
        </div>
      </Container>
    </section>
  );
}

function CategoryRail() {
  const tiles = [...getProductTiles("machinery"), ...getProductTiles("hand")];
  return (
    <div className="border-b border-hairline bg-surface">
      <Container>
        <ul className="-mx-4 flex gap-px overflow-x-auto px-4 py-4 sm:mx-0 sm:px-0 [scrollbar-width:none]">
          {tiles.map(({ category, image }) => (
            <li key={category.slug} className="shrink-0">
              <Link href={routes.productCategory(category.slug)} className="group flex items-center gap-3 rounded-md px-3 py-2 text-body-sm text-ink transition-colors hover:bg-surface-elevated">
                <span className="relative size-10 shrink-0 overflow-hidden rounded-sm bg-white">
                  {image ? <Image src={image.src} alt="" fill sizes="40px" className="object-contain p-1" /> : null}
                </span>
                <span className="whitespace-nowrap">{category.shortTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}

function QualityColumns() {
  return (
    <Section id="quality" tone="canvas" labelledBy="quality-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="quality-heading" eyebrow={qualityContent.eyebrow} title={qualityContent.heading} description={qualityContent.body} />
        </Reveal>
        <Reveal as="ol" stagger={0.05} className="mt-10 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li key={b.index} className="bg-surface p-6">
              <span className="font-heading text-caption font-bold text-muted">{b.index}</span>
              <h3 className="mt-4 text-title-md text-ink">{b.title}</h3>
              <p className="mt-2 text-body-sm text-muted">{b.description}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function ProductGrid({ id, group, tone }: { id: string; group: ProductGroupId; tone: "surface" | "canvas" }) {
  const copy = group === "hand" ? sectionCopy.products : sectionCopy.machinery;
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-heading`}>
      <Container>
        <Reveal>
          <SectionHeading id={`${id}-heading`} eyebrow={copy.eyebrow} title={copy.heading} description={copy.body} action={<ArrowLink href={copy.cta.href}>{copy.cta.label}</ArrowLink>} />
        </Reveal>
        <Reveal as="ul" stagger={0.04} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {getProductTiles(group).map(({ category, image, altImage }) => (
            <li key={category.slug} className="flex">
              <ProductCard
                href={routes.productCategory(category.slug)}
                title={category.title}
                description={category.description}
                eyebrow={group === "hand" ? "Hand tools and garden care" : "Garden machinery"}
                image={image}
                altImage={altImage}
                sizes="(max-width: 743px) 100vw, (max-width: 1127px) 50vw, 25vw"
                fallback={<p className="mt-auto font-heading text-title-lg text-muted-soft">{category.shortTitle}</p>}
                cta="View"
              />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function AboutTable() {
  const { eyebrow, heading, paragraphs, facts, cta, image } = aboutContent;
  return (
    <Section id="about" tone="canvas" labelledBy="about-heading">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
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
        <Reveal delay={0.06} className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-soft">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 743px) 100vw, 23vw" className="object-cover" />
          </div>
          <dl className="self-end">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-hairline py-3">
                <dt className="text-caption text-muted">{f.label}</dt>
                <dd className="mt-0.5 text-body-sm font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}

function Applications() {
  const { eyebrow, heading, body, items } = catalogue.applications;
  return (
    <Section id="applications" tone="surface" labelledBy="applications-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="applications-heading" eyebrow={eyebrow} title={heading} description={body} />
        </Reveal>
        <Reveal as="ul" stagger={0.04} className="mt-10 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <li key={item.title} className="flex gap-5 bg-surface p-6">
              <span className="font-heading text-caption font-bold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-title-sm text-ink">{item.title}</h3>
                <p className="mt-1.5 text-body-sm text-muted">{item.note}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function Offer() {
  return (
    <Section id="solutions" tone="canvas" labelledBy="solutions-heading">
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
    <Section id="testimonials" tone="surface" labelledBy="testimonials-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading id="testimonials-heading" eyebrow={sectionCopy.testimonials.eyebrow} title={sectionCopy.testimonials.heading} description={sectionCopy.testimonials.body} />
        </Reveal>
        <Reveal as="ul" stagger={0.05} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <li key={t.name} className="flex">
              <TestimonialCard testimonial={t} />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/**
 * Everything under the hero: the structured body also used by the home page.
 * `brands` swaps the brand section; Home passes the orbit from concept 6.
 */
export function CatalogueBody({ brands = <BrandWall tone="elevated" /> }: { brands?: ReactNode }) {
  return (
    <>
      <CategoryRail />
      <QualityColumns />
      <ProductGrid id="products" group="hand" tone="surface" />
      <AboutTable />
      <ProductGrid id="machinery" group="machinery" tone="surface" />
      <Applications />
      {brands}
      <Offer />
      <Voices />
      <ContactSection />
    </>
  );
}

export function ConceptTwo() {
  return (
    <>
      <CatalogueHero />
      <CatalogueBody />
    </>
  );
}
