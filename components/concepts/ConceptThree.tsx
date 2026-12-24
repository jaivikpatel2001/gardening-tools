import Image from "next/image";
import Link from "next/link";

import { ProductCard } from "@/components/cards/ProductCard";
import { MowerTypes } from "@/components/concepts/MowerTypes";
import { ContactSection } from "@/components/home/ContactSection";
import { FilmTrack } from "@/components/home/FilmTrack";
import { BrandWall } from "@/components/sections/BrandWall";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { engineering } from "@/data/concepts";
import { scrubHero } from "@/data/heroFilm";
import { aboutContent, heroContent, sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";
import {
  formatPowerSource,
  getCategoriesInGroup,
  getChildren,
  getGallery,
  getProductTiles,
} from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { PowerSource } from "@/types/content";

/**
 * Concept 3: Modern Engineering and Performance.
 *
 * The product is examined rather than displayed. The hero is a numbered
 * callout over the cutting cylinder, the machinery section is a tabbed
 * comparison of the three mower types, the cylinder film is scrubbed by the
 * scroll, and the range is laid out as a power-source matrix. Bold type,
 * ruled grids, white and pale grey, black ink. Everything stated is read from
 * the catalogue; the matrix cannot drift from the range.
 */

const SOURCES: readonly PowerSource[] = [
  "manual",
  "electric",
  "battery",
  "petrol",
];

export function EngineeringHero() {
  const { closeUp, callouts } = engineering;
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-canvas pt-28 lg:pt-36"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:items-end lg:gap-16">
          <div>
            <Eyebrow>{engineering.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-5 text-display-2xl text-ink">
              {engineering.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-lg text-body-lg text-muted">
              {engineering.body}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={engineering.ctas.primary.href}>
                {engineering.ctas.primary.label}
              </Button>
              <Button
                href={engineering.ctas.secondary.href}
                variant="secondary"
              >
                {engineering.ctas.secondary.label}
              </Button>
            </div>
          </div>
          <ol
            aria-label="Parts of the cutting cylinder"
            className="grid gap-x-8 border-t border-hairline sm:grid-cols-3 lg:border-t-0"
          >
            {callouts.map((c) => (
              <li
                key={c.n}
                className="flex gap-3 border-b border-hairline py-4 lg:border-b-0 lg:border-t lg:pt-4"
              >
                <span className="font-heading text-caption font-bold tabular-nums text-brand">
                  {c.n}
                </span>
                <span className="text-body-sm font-semibold text-ink">
                  {c.label}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <figure className="relative mt-12 aspect-[16/10] overflow-hidden rounded-lg bg-surface-soft sm:aspect-[21/9]">
          <Image
            src={closeUp.src}
            alt={closeUp.alt}
            fill
            preload
            sizes="(max-width: 1440px) 100vw, 1400px"
            className="object-cover"
          />
          {callouts.map((c) => (
            <span
              key={c.n}
              aria-hidden="true"
              style={{ left: `${c.x}%`, top: `${c.y}%` }}
              className="absolute grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white font-heading text-caption font-bold text-ink shadow-float max-sm:hidden"
            >
              {c.n}
            </span>
          ))}
          <figcaption className="photo-chip absolute left-4 top-4">
            {heroContent.closeUp.eyebrow}
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

function Standards() {
  return (
    <Section id="quality" tone="surface" labelledBy="quality-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="quality-heading"
            eyebrow="Quality tools"
            title="Checked Before It Is Stocked"
          />
        </Reveal>
        <Reveal
          as="ol"
          stagger={0.05}
          className="mt-10 grid border-t border-hairline sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefits.map((b) => (
            <li
              key={b.index}
              className="border-b border-hairline py-6 lg:border-b-0 lg:border-r lg:pr-6 lg:last:border-r-0 lg:[&:not(:first-child)]:pl-6"
            >
              <span className="font-heading text-display-lg font-extrabold tabular-nums text-ink">
                {b.index}
              </span>
              <h3 className="mt-4 text-title-md text-ink">{b.title}</h3>
              <p className="mt-2 text-body-sm text-muted">{b.description}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function Tiles({
  id,
  group,
  tone,
}: {
  id: string;
  group: "hand" | "machinery";
  tone: "canvas" | "surface";
}) {
  const copy = group === "hand" ? sectionCopy.products : sectionCopy.machinery;
  return (
    <Section id={id} tone={tone} labelledBy={`${id}-heading`}>
      <Container>
        <Reveal>
          <SectionHeading
            id={`${id}-heading`}
            eyebrow={copy.eyebrow}
            title={copy.heading}
            description={copy.body}
            action={
              <ArrowLink href={copy.cta.href}>{copy.cta.label}</ArrowLink>
            }
          />
        </Reveal>
        <Reveal
          as="ul"
          stagger={0.04}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {getProductTiles(group).map(({ category, image, altImage }) => (
            <li key={category.slug} className="flex">
              <ProductCard
                href={routes.productCategory(category.slug)}
                title={category.title}
                description={category.description}
                image={image}
                altImage={altImage}
                fit="contain"
                sizes="(max-width: 743px) 100vw, (max-width: 1127px) 50vw, 25vw"
                fallback={
                  <p className="mt-auto font-heading text-title-lg text-muted-soft">
                    {category.shortTitle}
                  </p>
                }
                cta="View"
              />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function TheCut() {
  const { film, poster, screens, map, captions } = scrubHero;
  return (
    <Section id="the-cut" tone="canvas" size="none" labelledBy="cut-heading">
      <Container className="py-16 lg:py-24">
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="cut-heading"
            eyebrow={heroContent.closeUp.eyebrow}
            title={heroContent.closeUp.heading}
            description={heroContent.closeUp.body}
          />
        </Reveal>
      </Container>
      <FilmTrack
        film={film}
        poster={poster}
        mode="scrub"
        screens={screens}
        map={map}
      >
        {captions.map((c) => (
          <div
            key={c.heading}
            data-caption
            data-from={c.from}
            data-to={c.to}
            className="film-caption film-only scrim-caption left-0 right-0 p-8 pt-24 lg:p-12"
          >
            <Container>
              <p className="text-eyebrow uppercase text-white/70">
                {c.eyebrow}
              </p>
              <p className="mt-2 max-w-xl text-display-sm text-white">
                {c.heading}
              </p>
              <p className="mt-2 max-w-lg text-body-md text-white/85">
                {c.body}
              </p>
            </Container>
          </div>
        ))}
      </FilmTrack>
    </Section>
  );
}

function Types() {
  const children = getChildren("lawn-mowers");
  const types = children.map((child, i) => ({
    label: child.shortTitle,
    note: child.description,
    image:
      getGallery(child)[0] ??
      heroContent.scenes[i % heroContent.scenes.length].image,
    points: child.features.slice(0, 4),
    href: routes.productCategory(child.slug),
  }));
  return (
    <Section id="machinery-types" tone="surface" labelledBy="types-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="types-heading"
            eyebrow="Lawn mowers"
            title="Three Mowers, Compared"
            description="Pick the lawn and the machine follows. Each type is shown with the things that actually decide between them."
          />
        </Reveal>
        <div className="mt-10">
          <MowerTypes types={types} />
        </div>
      </Container>
    </Section>
  );
}

function Matrix() {
  const rows = getCategoriesInGroup("machinery").filter(
    (c) => !c.parent && c.powerSources && c.powerSources.length > 0,
  );
  const { eyebrow, heading, body } = engineering.matrix;
  return (
    <Section id="matrix" tone="canvas" labelledBy="matrix-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="matrix-heading"
            eyebrow={eyebrow}
            title={heading}
            description={body}
          />
        </Reveal>
        <Reveal className="mt-10 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-left">
            <thead>
              <tr className="border-b border-hairline-strong text-eyebrow uppercase text-muted">
                <th scope="col" className="py-3 pr-4 font-semibold">
                  Machine
                </th>
                {SOURCES.map((s) => (
                  <th key={s} scope="col" className="py-3 pr-4 font-semibold">
                    {formatPowerSource(s)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr key={c.slug} className="border-b border-hairline">
                  <th scope="row" className="py-4 pr-4 font-normal">
                    <Link
                      href={routes.productCategory(c.slug)}
                      className="text-body-md font-semibold text-ink hover:text-brand"
                    >
                      {c.shortTitle}
                    </Link>
                  </th>
                  {SOURCES.map((s) => (
                    <td key={s} className="py-4 pr-4">
                      {c.powerSources?.includes(s) ? (
                        <span
                          aria-label="Available"
                          className="inline-block size-2.5 rounded-full bg-brand"
                        />
                      ) : (
                        <span
                          aria-label="Not in the range"
                          className="inline-block h-px w-3 bg-hairline-strong"
                        />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </Section>
  );
}

function AboutFacts() {
  const { eyebrow, heading, paragraphs, facts, cta } = aboutContent;
  return (
    <Section id="about" tone="surface" labelledBy="about-heading">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow={eyebrow}
            title={heading}
          />
          <div className="mt-6 flex flex-col gap-4 text-body-md text-body">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ArrowLink href={cta.href} className="mt-8">
            {cta.label}
          </ArrowLink>
        </Reveal>
        <Reveal
          as="dl"
          delay={0.06}
          className="grid content-start border-t border-hairline-strong"
        >
          {facts.map((f) => (
            <div
              key={f.label}
              className="grid gap-1 border-b border-hairline py-4 sm:grid-cols-[10rem_minmax(0,1fr)]"
            >
              <dt className="text-caption uppercase text-muted">{f.label}</dt>
              <dd className="text-body-md font-semibold text-ink">{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function OfferAndVoices() {
  return (
    <Section id="solutions" tone="canvas" labelledBy="solutions-heading">
      <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionHeading
            id="solutions-heading"
            eyebrow={sectionCopy.solutions.eyebrow}
            title={sectionCopy.solutions.heading}
          />
          <ol className="mt-8 border-t border-hairline-strong">
            {solutions.map((s, i) => (
              <li
                key={s.slug}
                className="grid gap-2 border-b border-hairline py-5 sm:grid-cols-[3rem_minmax(0,1fr)]"
              >
                <span className="font-heading text-caption font-bold tabular-nums text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-title-md text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-body-sm text-muted">
                    {s.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.06}>
          <SectionHeading
            id="testimonials-heading"
            eyebrow={sectionCopy.testimonials.eyebrow}
            title={sectionCopy.testimonials.heading}
          />
          <ul className="mt-8 grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.name} className="bg-surface p-6">
                <blockquote className="text-body-md font-semibold text-ink">
                  “{t.quote}”
                </blockquote>
                <p className="mt-4 text-caption text-muted">
                  {t.name}, {t.source}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

export function ConceptThree() {
  return (
    <>
      <EngineeringHero />
      <Standards />
      <Tiles id="products" group="hand" tone="canvas" />
      <AboutFacts />
      <Types />
      <TheCut />
      <Matrix />
      <Tiles id="machinery" group="machinery" tone="surface" />
      <BrandWall tone="elevated" />
      <OfferAndVoices />
      <ContactSection />
    </>
  );
}
