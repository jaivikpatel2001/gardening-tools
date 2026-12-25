import Image from "next/image";

import { LeafSprig } from "@/components/home/LeafSprig";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/home";

/**
 * Who the company is: the introduction, a portrait photograph of one of the
 * machines, and a list of facts, in three columns. Every fact is read from
 * `config/site.ts` or stated by the client; nothing is counted, rounded or
 * claimed. The photograph is the client's own.
 */
export function AboutSection() {
  const { eyebrow, heading, accent, paragraphs, facts, cta, image } = aboutContent;

  return (
    <Section id="about" tone="elevated" labelledBy="about-heading" className="scroll-mt-28 overflow-hidden">
      <LeafSprig corner="bottom-left-small" />
      <Container className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1.05fr)_minmax(0,1.05fr)] lg:gap-12">
        <Reveal className="sm:col-span-2 lg:col-span-1">
          <SectionHeading id="about-heading" eyebrow={eyebrow} title={heading} accent={accent} />
          <div className="mt-6 flex flex-col gap-4 text-body-md text-body">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Button href={cta.href} variant="outline" size="lg" className="mt-8">
            {cta.label}
            <ArrowIcon />
          </Button>
        </Reveal>

        <Reveal delay={0.06} className="lg:self-center">
          <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-surface-soft">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(max-width: 743px) 100vw, (max-width: 1127px) 50vw, 28vw"
              // Keeps both the mower and the grass box beside it in the frame.
              className="object-cover object-[67%_50%]"
            />
          </div>
        </Reveal>

        <Reveal as="dl" delay={0.12} className="self-center">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="group/fact flex gap-4">
              <span
                aria-hidden="true"
                className="mt-3 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-tint text-brand"
              >
                <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
              </span>
              <div className="flex-1 border-b border-hairline-strong py-3 group-last/fact:border-b-0">
                <dt className="text-caption text-muted">{label}</dt>
                <dd className="mt-0.5 text-body-sm font-semibold text-ink">{value}</dd>
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
