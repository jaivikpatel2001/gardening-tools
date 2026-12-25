import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureContent } from "@/data/home";

/**
 * The icon-led feature band: the heading and a line of copy on the left, six
 * points on the right, each a line icon on a pale green disc over a short
 * title and a sentence. What buying from this counter includes, not a list of
 * adjectives: every point names something the business does today. Ruled
 * cells, no illustrations, no figures.
 */
export function FeatureBand() {
  const { eyebrow, heading, accent, body, cta, points } = featureContent;

  return (
    <Section id="why-us" tone="surface" labelledBy="why-us-heading" className="scroll-mt-28">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="why-us-heading" eyebrow={eyebrow} title={heading} accent={accent} description={body} />
          <ArrowLink href={cta.href} tone="brand" className="mt-8">
            {cta.label}
          </ArrowLink>
        </Reveal>

        <Reveal as="ul" stagger={0.05} className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
          {points.map((point) => {
            const Icon = point.icon;
            return (
              <li key={point.title} className="flex gap-4 border-t border-hairline py-5">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-surface-tint text-brand"
                >
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="text-title-sm text-ink">{point.title}</h3>
                  <p className="mt-1.5 text-body-sm text-muted">{point.description}</p>
                </div>
              </li>
            );
          })}
        </Reveal>
      </Container>
    </Section>
  );
}
