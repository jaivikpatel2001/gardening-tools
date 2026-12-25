import { FeatureCard } from "@/components/home/FeatureCard";
import { LeafSprig } from "@/components/home/LeafSprig";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { benefits } from "@/data/benefits";
import { qualityContent } from "@/data/home";

/**
 * What "quality tools" means here, stated as the four things a product is
 * checked against before it is stocked: the heading on the left, the four
 * numbered cards in a two by two on the right.
 */
export function QualityTools() {
  const { eyebrow, heading, accent, body } = qualityContent;

  return (
    <Section id="quality" tone="elevated" labelledBy="quality-heading" className="scroll-mt-28 overflow-hidden">
      <LeafSprig />
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="quality-heading" eyebrow={eyebrow} title={heading} accent={accent} description={body} />
        </Reveal>

        <Reveal as="ol" stagger={0.06} className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {benefits.map((benefit) => (
            <li key={benefit.index}>
              <FeatureCard {...benefit} />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
