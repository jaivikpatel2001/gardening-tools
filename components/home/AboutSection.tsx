import Image from "next/image";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/home";

/**
 * Who the company is, in two paragraphs, a portrait photograph and a table of
 * facts. Every value in the table is read from `config/site.ts` or stated by
 * the client; nothing is counted, rounded or claimed. The photograph is the
 * client's own. On the light grey, between the white product grid above and
 * the white feature band below.
 */
export function AboutSection() {
  const { eyebrow, heading, accent, paragraphs, facts, cta, image } = aboutContent;

  return (
    <Section id="about" tone="elevated" labelledBy="about-heading" className="scroll-mt-28">
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading id="about-heading" eyebrow={eyebrow} title={heading} accent={accent} />
          <div className="mt-6 flex flex-col gap-4 text-body-md text-body">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ArrowLink href={cta.href} tone="brand" className="mt-8">
            {cta.label}
          </ArrowLink>
        </Reveal>

        <Reveal delay={0.06} className="grid gap-6 sm:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-soft">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 743px) 100vw, 23vw" className="object-cover" />
          </div>
          <dl className="self-end">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-hairline-strong py-3">
                <dt className="text-caption text-muted">{fact.label}</dt>
                <dd className="mt-0.5 text-body-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </Section>
  );
}
