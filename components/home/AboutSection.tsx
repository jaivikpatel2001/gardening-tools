import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImagePlate } from "@/components/ui/ImagePlate";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { aboutContent } from "@/data/home";

/**
 * Who the company is, in two paragraphs and a table of facts. Every value in
 * the table is read from `config/site.ts` or stated by the client; nothing is
 * counted, rounded or claimed. The photograph is the client's own.
 */
export function AboutSection() {
  const { eyebrow, heading, paragraphs, facts, cta, image } = aboutContent;

  return (
    <Section id="about" tone="elevated" labelledBy="about-heading" className="scroll-mt-16">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 id="about-heading" className="mt-5 text-display-md text-ink">
            {heading}
          </h2>
          <div className="mt-6 flex flex-col gap-4 text-body-md text-body">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ArrowLink href={cta.href} className="mt-8">
            {cta.label}
          </ArrowLink>
        </Reveal>

        <Reveal delay={0.06}>
          <ImagePlate image={image} ratio="3/2" sizes="(max-width: 1127px) 100vw, 46vw" zoomOnHover={false} />
          <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-hairline py-3.5">
                <dt className="text-caption text-muted">{fact.label}</dt>
                <dd className="mt-1 text-body-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}
