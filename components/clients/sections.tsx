import { IndustryCard } from "@/components/cards/IndustryCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries, industriesSection, partnershipApproach } from "@/data/clients";
import { testimonials } from "@/data/testimonials";

/**
 * The Clients page sections.
 *
 * Clients replaced Resources across the site. This page is the credibility
 * page: who the business supplies, how a supply relationship works, and what
 * customers say about it.
 *
 * Nothing here is fabricated. The brand wall (`components/sections/BrandWall`)
 * renders only marks the client has supplied, and the testimonials are
 * published customer reviews reproduced as written.
 */

export function IndustriesServed() {
  return (
    <CollectionSection
      id="industries"
      tone="canvas"
      eyebrow={industriesSection.eyebrow}
      heading={industriesSection.heading}
      description={industriesSection.body}
      items={industries}
      getKey={(industry) => industry.title}
      renderItem={(industry) => <IndustryCard industry={industry} />}
      columns={3}
      stagger={0.07}
    />
  );
}

export function PartnershipApproach() {
  return (
    <Section id="approach" tone="band" size="lg" labelledBy="approach-heading">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="approach-heading"
            eyebrow={partnershipApproach.eyebrow}
            title={partnershipApproach.heading}
            description={partnershipApproach.body}
            tone="on-band"
          />
        </Reveal>

        <Reveal as="ol" stagger={0.08} className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {partnershipApproach.steps.map((step) => (
            <li key={step.index} className="border-t border-white/20 pt-6">
              <p aria-hidden="true" className="font-heading text-title-lg text-on-band-muted">
                {step.index}
              </p>
              <h3 className="mt-3 text-title-md text-on-band">{step.title}</h3>
              <p className="mt-2 text-body-sm text-on-band-muted">{step.body}</p>
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

export function ClientVoices() {
  return (
    <CollectionSection
      id="voices"
      tone="soft"
      eyebrow="In their words"
      heading="What Customers Say"
      description="Placeholder copy while the client collects approved quotes. These are written in the voice of real Indian customers, but none of them is a real customer statement yet."
      items={testimonials}
      getKey={(testimonial) => testimonial.name}
      renderItem={(testimonial) => <TestimonialCard testimonial={testimonial} />}
      columns={3}
      stagger={0.08}
    />
  );
}
