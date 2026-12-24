import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { qualityContent } from "@/data/home";

/**
 * What "quality tools" means here, stated as the four things a product is
 * checked against before it is stocked. A ruled grid of numbered points, with
 * the heading beside it; no icons and no photograph, because the claim is a
 * standard, not a picture.
 */
export function QualityTools() {
  const { eyebrow, heading, body } = qualityContent;

  return (
    <Section id="quality" tone="elevated" labelledBy="quality-heading" className="scroll-mt-16">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="quality-heading" eyebrow={eyebrow} title={heading} description={body} />
        </Reveal>

        <Reveal as="ol" stagger={0.06} className="grid sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li
              key={benefit.index}
              className="border-t border-hairline py-6 sm:pr-8 sm:odd:border-r sm:even:pl-8"
            >
              <span className="font-heading text-caption font-bold tabular-nums text-muted">
                {benefit.index}
              </span>
              <h3 className="mt-3 text-title-md text-ink">{benefit.title}</h3>
              <p className="mt-2 text-body-sm text-muted">{benefit.description}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
