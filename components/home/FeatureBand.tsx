import { FeatureCard } from "@/components/home/FeatureCard";
import { LeafSprig } from "@/components/home/LeafSprig";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureContent } from "@/data/home";

/**
 * Why buy from us: the heading, a line of copy and the call to action on the
 * left, six cards on the right. What buying from this counter includes, not a
 * list of adjectives: every point names something the business does today.
 */
export function FeatureBand() {
  const { eyebrow, heading, accent, body, cta, points } = featureContent;

  return (
    <Section id="why-us" tone="surface" labelledBy="why-us-heading" className="scroll-mt-28 overflow-hidden">
      <LeafSprig />
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-14">
        <Reveal>
          <SectionHeading id="why-us-heading" eyebrow={eyebrow} title={heading} accent={accent} description={body} />
          <Button href={cta.href} variant="outline" size="lg" className="mt-8">
            {cta.label}
            <ArrowIcon />
          </Button>
        </Reveal>

        <Reveal as="ul" stagger={0.05} className="grid gap-5 sm:grid-cols-2">
          {points.map((point) => (
            <li key={point.title}>
              <FeatureCard {...point} />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
