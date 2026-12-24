import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/cards/ProductCard";
import { ContactSection } from "@/components/home/ContactSection";
import { BrandWall } from "@/components/sections/BrandWall";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { benefits } from "@/data/benefits";
import { editorial } from "@/data/concepts";
import { aboutContent, heroContent, sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";
import { getProductTiles } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

/**
 * Concept 5: Editorial Machinery Experience.
 *
 * A magazine issue rather than a brochure. The hero is a typographic spread:
 * the tagline set enormous across the page, a portrait photograph hung to
 * the right, a close-up inset over its corner, and a numbered table of
 * contents. Every section after it is a chapter with a roman numeral and a
 * running head, laid out off-centre: text in one column, the material in the
 * other, the alignment shifting from chapter to chapter so the eye keeps
 * moving. White paper, black ink, one green rule.
 */

function Chapter({ n, title, children, id, tone = "canvas", labelledBy }: { n: string; title: string; id: string; tone?: "canvas" | "surface"; labelledBy: string; children: React.ReactNode }) {
  return (
    <Section id={id} tone={tone} labelledBy={labelledBy} size="none" className="border-t border-ink/15">
      <Container className="py-14 lg:py-20">
        <div className="flex items-baseline justify-between gap-6 text-eyebrow uppercase text-muted">
          <span className="font-heading text-title-md font-bold normal-case text-ink">{n}</span>
          <span>{title}</span>
        </div>
        <div className="mt-10">{children}</div>
      </Container>
    </Section>
  );
}

export function EditorialHero() {
  return (
    <section aria-labelledby="hero-heading" className="bg-canvas pt-24 lg:pt-32">
      <Container>
        <div className="flex items-baseline justify-between border-b border-ink pb-3 text-eyebrow uppercase text-muted">
          <span>{editorial.issue}</span>
          <span>{editorial.eyebrow}</span>
        </div>
        <div className="relative grid gap-10 pt-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h1 id="hero-heading" className="font-heading text-[clamp(3rem,1rem+8vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] text-ink">
              {editorial.heading}
            </h1>
            <p className="mt-10 max-w-md text-body-lg text-body lg:ml-[25%]">{editorial.standfirst}</p>
            <div className="mt-8 flex flex-wrap gap-3 lg:ml-[25%]">
              <Button href={editorial.ctas.primary.href}>{editorial.ctas.primary.label}</Button>
              <Button href={editorial.ctas.secondary.href} variant="secondary">
                {editorial.ctas.secondary.label}
              </Button>
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:-mt-24">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-soft">
              <Image src={editorial.portrait.src} alt={editorial.portrait.alt} fill preload sizes="(max-width: 1127px) 100vw, 40vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 -left-6 hidden aspect-[4/3] w-[46%] overflow-hidden rounded-lg border-4 border-canvas bg-surface-soft shadow-float sm:block">
              <Image src={editorial.inset.src} alt={editorial.inset.alt} fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </div>
        <ol aria-label="Contents" className="mt-20 grid gap-x-8 border-t border-ink sm:grid-cols-3 lg:grid-cols-6">
          {editorial.chapters.map((c) => (
            <li key={c.n} className="flex items-baseline gap-3 border-b border-hairline py-3 sm:border-b-0">
              <span className="font-heading text-caption font-bold text-ink">{c.n}</span>
              <span className="text-body-sm text-muted">{c.title}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Quality() {
  return (
    <Chapter n="I" title="Quality tools" id="quality" labelledBy="quality-heading">
      <div className="grid gap-10 lg:grid-cols-12">
        <h2 id="quality-heading" className="text-display-lg text-ink lg:col-span-5">
          What Earns a Place on the Shelf
        </h2>
        <Reveal as="ol" stagger={0.06} className="lg:col-span-6 lg:col-start-7">
          {benefits.map((b) => (
            <li key={b.index} className="grid gap-2 border-t border-hairline py-5 sm:grid-cols-[4rem_minmax(0,1fr)]">
              <span className="font-heading text-caption font-bold text-muted">{b.index}</span>
              <div>
                <h3 className="text-title-md text-ink">{b.title}</h3>
                <p className="mt-1.5 text-body-sm text-muted">{b.description}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </Chapter>
  );
}

function Range({ n, id, group, flip }: { n: string; id: string; group: "hand" | "machinery"; flip?: boolean }) {
  const copy = group === "hand" ? sectionCopy.products : sectionCopy.machinery;
  const tiles = getProductTiles(group);
  return (
    <Chapter n={n} title={copy.eyebrow} id={id} labelledBy={`${id}-heading`} tone={flip ? "surface" : "canvas"}>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className={flip ? "lg:col-span-4 lg:col-start-9 lg:row-start-1" : "lg:col-span-4"}>
          <h2 id={`${id}-heading`} className="text-display-md text-ink">
            {copy.heading}
          </h2>
          <p className="mt-4 text-body-md text-muted">{copy.body}</p>
          <ArrowLink href={copy.cta.href} className="mt-6">
            {copy.cta.label}
          </ArrowLink>
        </div>
        <Reveal as="ul" stagger={0.05} className={`grid gap-5 sm:grid-cols-2 ${flip ? "lg:col-span-7 lg:col-start-1 lg:row-start-1" : "lg:col-span-7 lg:col-start-6"}`}>
          {tiles.map(({ category, image, altImage }, i) => (
            <li key={category.slug} className={`flex ${i % 2 === 1 ? "sm:mt-12" : ""}`}>
              <ProductCard
                href={routes.productCategory(category.slug)}
                title={category.title}
                description={category.description}
                image={image}
                altImage={altImage}
                sizes="(max-width: 743px) 100vw, (max-width: 1127px) 50vw, 28vw"
                fallback={<p className="mt-auto font-heading text-title-lg text-muted-soft">{category.shortTitle}</p>}
                cta="View"
              />
            </li>
          ))}
        </Reveal>
      </div>
    </Chapter>
  );
}

function Company() {
  const { paragraphs, facts, cta, image } = aboutContent;
  return (
    <Chapter n="III" title="The company" id="about" labelledBy="about-heading">
      <div className="grid gap-10 lg:grid-cols-12">
        <Reveal className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-soft lg:col-span-4">
          <Image src={image.src} alt={image.alt} fill sizes="(max-width: 1127px) 100vw, 33vw" className="object-cover" />
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <h2 id="about-heading" className="text-display-lg text-ink">
            {aboutContent.heading}
          </h2>
          <div className="mt-6 columns-1 gap-8 text-body-md text-body sm:columns-2">
            {paragraphs.map((p) => (
              <p key={p} className="mb-4 break-inside-avoid">
                {p}
              </p>
            ))}
          </div>
          <dl className="mt-8 grid gap-x-8 border-t border-ink sm:grid-cols-3">
            {facts.map((f) => (
              <div key={f.label} className="border-b border-hairline py-3">
                <dt className="text-caption text-muted">{f.label}</dt>
                <dd className="mt-0.5 text-body-sm font-semibold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
          <ArrowLink href={cta.href} className="mt-8">
            {cta.label}
          </ArrowLink>
        </div>
      </div>
    </Chapter>
  );
}

function Mowers() {
  return (
    <Chapter n="IV" title="Lawn mowers by type" id="machinery-types" labelledBy="mowers-heading">
      <h2 id="mowers-heading" className="sr-only">
        Lawn mowers by type
      </h2>
      <Reveal as="ol" stagger={0.08} className="grid gap-8 lg:grid-cols-3">
        {heroContent.scenes.map((scene, i) => (
          <li key={scene.label} className={i === 1 ? "lg:mt-20" : i === 2 ? "lg:mt-40" : ""}>
            <span className="font-heading text-display-lg font-extrabold text-ink">{String(i + 1).padStart(2, "0")}</span>
            <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg bg-surface-soft">
              <Image src={scene.image.src} alt={scene.image.alt} fill sizes="(max-width: 1127px) 100vw, 33vw" className="object-cover" />
            </div>
            <h3 className="mt-4 text-title-lg text-ink">{scene.label}</h3>
            <p className="mt-1 text-body-sm text-muted">{scene.note}</p>
            <Link href={routes.productCategory("lawn-mowers")} className="mt-3 inline-block text-body-sm font-semibold text-ink underline-offset-4 hover:underline">
              Lawn mowers by type
            </Link>
          </li>
        ))}
      </Reveal>
    </Chapter>
  );
}

function OfferAndVoices() {
  return (
    <Chapter n="VI" title="What we offer" id="solutions" labelledBy="solutions-heading" tone="surface">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 id="solutions-heading" className="text-display-md text-ink">
            {sectionCopy.solutions.heading}
          </h2>
          <Reveal as="ol" stagger={0.05} className="mt-8">
            {solutions.map((s) => (
              <li key={s.slug} className="border-t border-hairline py-4">
                <h3 className="text-title-sm text-ink">{s.title}</h3>
                <p className="mt-1 text-body-sm text-muted">{s.description}</p>
              </li>
            ))}
          </Reveal>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="text-display-md text-ink">{sectionCopy.testimonials.heading}</h2>
          <Reveal as="ul" stagger={0.06} className="mt-8 flex flex-col gap-10">
            {testimonials.map((t) => (
              <li key={t.name} className="border-l-2 border-brand pl-6">
                <blockquote className="font-heading text-display-sm font-semibold text-ink">“{t.quote}”</blockquote>
                <p className="mt-3 text-caption text-muted">
                  {t.name}, {t.source}
                </p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}

export function ConceptFive() {
  return (
    <>
      <EditorialHero />
      <Quality />
      <Range n="II" id="products" group="hand" />
      <Company />
      <Mowers />
      <Range n="V" id="machinery" group="machinery" flip />
      <BrandWall tone="elevated" />
      <OfferAndVoices />
      <ContactSection />
    </>
  );
}
