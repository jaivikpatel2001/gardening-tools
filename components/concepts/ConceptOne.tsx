import Image from "next/image";

import { ProductCard } from "@/components/cards/ProductCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { HeroVideo } from "@/components/home/HeroVideo";
import { BrandWall } from "@/components/sections/BrandWall";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { site } from "@/config/site";
import { benefits } from "@/data/benefits";
import { cinematic, heroFilm } from "@/data/concepts";
import { aboutContent, heroContent, qualityContent, sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";
import { getProductTiles } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

/**
 * Concept 1: Cinematic Machinery Brand.
 *
 * The film is the page. It opens full-bleed with the headline set into its
 * lower left, and the dark ground it establishes carries through every section
 * until the contact form, which comes back to the light so the footer is not
 * a second deep band. Type is large and editorial, photography runs the full
 * width, products sit as white plates on the dark field the way machinery
 * sits in a showroom. Nothing moves that the reader has not asked to move,
 * apart from the film.
 */

export function CinematicHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate min-h-svh bg-band-ink text-on-band">
      <HeroVideo src={heroFilm.src} poster={heroFilm.poster} className="absolute inset-0 -z-10" />
      {/* One scrim, bottom-weighted, so the type reads and the sky stays open. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

      <Container className="flex min-h-svh flex-col justify-end pb-12 pt-32 sm:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="max-w-3xl">
            <Eyebrow tone="on-band">{cinematic.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-6 text-display-2xl text-white">
              {cinematic.headingLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-white/85">{cinematic.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={cinematic.ctas.primary.href}>{cinematic.ctas.primary.label}</Button>
              <Button href={cinematic.ctas.secondary.href} variant="on-band">
                {cinematic.ctas.secondary.label}
              </Button>
            </div>
          </div>

          <ol aria-label="Lawn mowers by type" className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 pt-5 text-white/70 lg:flex-col lg:gap-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            {cinematic.index.map((label, i) => (
              <li key={label} className="flex items-baseline gap-3">
                <span className="font-heading text-caption font-bold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-body-sm">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

function QualityBand() {
  return (
    <Section id="quality" tone="ink" labelledBy="quality-heading" size="lg">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow tone="on-band">{qualityContent.eyebrow}</Eyebrow>
          <h2 id="quality-heading" className="mt-5 text-display-lg text-white">
            {qualityContent.heading}
          </h2>
        </Reveal>
        <Reveal as="ol" stagger={0.06} className="mt-12 grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b) => (
            <li key={b.index} className="bg-band-ink p-7 lg:p-8">
              <span className="font-heading text-display-md font-bold text-white/60">{b.index}</span>
              <h3 className="mt-6 text-title-md text-white">{b.title}</h3>
              <p className="mt-2 text-body-sm text-white/70">{b.description}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function DarkGrid({ id, group, copy }: { id: string; group: "hand" | "machinery"; copy: { eyebrow: string; heading: string; body: string } }) {
  return (
    <Section id={id} tone="ink" labelledBy={`${id}-heading`} className="border-t border-white/10">
      <Container>
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="on-band">{copy.eyebrow}</Eyebrow>
            <h2 id={`${id}-heading`} className="mt-5 text-display-md text-white">
              {copy.heading}
            </h2>
            <p className="mt-4 text-body-md text-white/70">{copy.body}</p>
          </div>
          <ArrowLink href={routes.products} tone="on-band">
            View All Products
          </ArrowLink>
        </Reveal>
        <Reveal as="ul" stagger={0.04} className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {getProductTiles(group).map(({ category, image, altImage }) => (
            <li key={category.slug} className="flex">
              <ProductCard
                href={routes.productCategory(category.slug)}
                title={category.title}
                description={category.description}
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

function ThreeMachines() {
  return (
    <Section id="machinery-types" tone="ink" size="none" labelledBy="machines-heading" className="border-t border-white/10 py-16 lg:py-24">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow tone="on-band">{cinematic.machinery.eyebrow}</Eyebrow>
          <h2 id="machines-heading" className="mt-5 text-display-lg text-white">
            {cinematic.machinery.heading}
          </h2>
          <p className="mt-4 text-body-md text-white/70">{cinematic.machinery.body}</p>
        </Reveal>
      </Container>
      <Reveal as="ul" stagger={0.08} className="mt-12 grid gap-px bg-white/10 sm:grid-cols-3">
        {heroContent.scenes.map((scene, i) => (
          <li key={scene.label} className="group relative aspect-[4/5] overflow-hidden bg-band-ink">
            <Image src={scene.image.src} alt={scene.image.alt} fill sizes="(max-width: 743px) 100vw, 34vw" className="object-cover transition-[scale] duration-700 ease-[var(--ease-organic)] group-hover:scale-[1.03] motion-reduce:transition-none" />
            <div className="scrim-caption absolute inset-x-0 bottom-0 p-7 pt-24">
              <p className="text-eyebrow uppercase text-white/70">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-display-sm text-white">{scene.label}</h3>
              <p className="mt-1 text-body-sm text-white/85">{scene.note}</p>
            </div>
          </li>
        ))}
      </Reveal>
    </Section>
  );
}

function AboutBand() {
  const { paragraphs, facts, image } = aboutContent;
  return (
    <Section id="about" tone="ink" size="none" labelledBy="about-heading" className="relative isolate overflow-hidden border-t border-white/10">
      <Image src={image.src} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-40" />
      <Container className="grid gap-10 py-20 lg:grid-cols-2 lg:gap-16 lg:py-32">
        <Reveal>
          <Eyebrow tone="on-band">{cinematic.about.eyebrow}</Eyebrow>
          <h2 id="about-heading" className="mt-5 text-display-lg text-white">
            {cinematic.about.heading}
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-body-md text-white/85">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ArrowLink href={routes.about} tone="on-band" className="mt-8">
            {aboutContent.cta.label}
          </ArrowLink>
        </Reveal>
        <Reveal as="dl" delay={0.06} className="grid content-end gap-x-8 sm:grid-cols-2">
          {facts.map((f) => (
            <div key={f.label} className="border-t border-white/20 py-3.5">
              <dt className="text-caption text-white/60">{f.label}</dt>
              <dd className="mt-1 text-body-sm font-semibold text-white">{f.value}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

function OfferAndVoices() {
  return (
    <Section id="solutions" tone="ink" labelledBy="solutions-heading" className="border-t border-white/10">
      <Container className="grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <Reveal>
          <Eyebrow tone="on-band">{sectionCopy.solutions.eyebrow}</Eyebrow>
          <h2 id="solutions-heading" className="mt-5 text-display-md text-white">
            {sectionCopy.solutions.heading}
          </h2>
          <ol className="mt-8 border-t border-white/20">
            {solutions.map((s, i) => (
              <li key={s.slug} className="grid gap-2 border-b border-white/20 py-5 sm:grid-cols-[3rem_minmax(0,1fr)]">
                <span className="font-heading text-caption font-bold tabular-nums text-white/60">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-title-md text-white">{s.title}</h3>
                  <p className="mt-1.5 text-body-sm text-white/70">{s.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.06}>
          <Eyebrow tone="on-band">{sectionCopy.testimonials.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-display-md text-white">{sectionCopy.testimonials.heading}</h2>
          <ul className="mt-8 flex flex-col gap-8">
            {testimonials.map((t) => (
              <li key={t.name}>
                <blockquote className="font-heading text-title-lg font-semibold text-white">“{t.quote}”</blockquote>
                <p className="mt-3 text-caption text-white/60">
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

function ContactLight() {
  const { contact } = site;
  return (
    <Section id="contact" tone="canvas" labelledBy="contact-heading">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <Reveal>
          <Eyebrow>{sectionCopy.contact.eyebrow}</Eyebrow>
          <h2 id="contact-heading" className="mt-5 text-display-md text-ink">
            {sectionCopy.contact.heading}
          </h2>
          <p className="mt-4 text-body-md text-muted">{sectionCopy.contact.body}</p>
          <ul className="mt-8 border-t border-hairline">
            {contact.phones.map((phone) => (
              <li key={phone.href} className="border-b border-hairline">
                <a href={phone.href} className="block py-4 font-heading text-display-sm text-ink hover:text-brand">
                  {phone.number}
                </a>
              </li>
            ))}
            <li className="border-b border-hairline py-4 text-body-md text-ink">
              <a href={contact.emailHref} className="hover:text-brand">{contact.email}</a>
            </li>
            <li className="py-4 text-body-sm text-muted">
              {contact.address.street}, {contact.address.area}, {contact.address.locality}, {contact.address.region}
            </li>
          </ul>
        </Reveal>
        <Reveal delay={0.06} className="rounded-lg border border-hairline bg-surface p-6 sm:p-8">
          <EnquiryForm />
        </Reveal>
      </Container>
    </Section>
  );
}

export function ConceptOne() {
  return (
    <>
      <CinematicHero />
      <QualityBand />
      <DarkGrid id="products" group="hand" copy={sectionCopy.products} />
      <AboutBand />
      <ThreeMachines />
      <DarkGrid id="machinery" group="machinery" copy={sectionCopy.machinery} />
      <BrandWall tone="ink" />
      <OfferAndVoices />
      <ContactLight />
    </>
  );
}
