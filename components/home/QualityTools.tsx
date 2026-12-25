import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { qualityContent } from "@/data/home";

/**
 * What "quality tools" means here, stated as the four things a product is
 * checked against before it is stocked. The heading sits beside a ruled grid
 * of the four points, each with a line icon on a pale green disc and its
 * index. On the pale green tint: the first brand-coloured surface after the
 * film, and the one that says what the range is held to.
 */
export function QualityTools() {
  const { eyebrow, heading, accent, body } = qualityContent;

  return (
    <Section id="quality" tone="tint" labelledBy="quality-heading" className="scroll-mt-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="quality-heading" eyebrow={eyebrow} title={heading} accent={accent} description={body} />
        </Reveal>

        <Reveal as="ol" stagger={0.06} className="grid gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-2">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <li key={benefit.index} className="flex gap-5 bg-surface p-6 lg:p-7">
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-surface-tint text-brand"
                >
                  <Icon className="h-[22px] w-[22px]" strokeWidth={1.6} />
                </span>
                <div>
                  <span className="font-heading text-caption font-bold tabular-nums text-brand-soft">{benefit.index}</span>
                  <h3 className="mt-1.5 text-title-md text-ink">{benefit.title}</h3>
                  <p className="mt-2 text-body-sm text-muted">{benefit.description}</p>
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
