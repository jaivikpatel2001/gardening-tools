import Image from "next/image";

import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { FeatureCard } from "@/components/home/FeatureCard";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { offerPoints, sectionCopy } from "@/data/home";
import { testimonials } from "@/data/testimonials";

/**
 * What we offer: the heading beside a planting bench that fades into the pale
 * green ground, over five cards. The picture is pinned to the right edge from
 * 900px and left out below that, where the cards need the room.
 */
export function SolutionsPreview() {
  const { eyebrow, heading, accent, body, image } = sectionCopy.solutions;

  return (
    <Section
      id="solutions"
      tone="tint"
      size="none"
      labelledBy="solutions-heading"
      className="scroll-mt-28 overflow-hidden pb-14 pt-14 sm:pb-[4.5rem] md:pt-0 lg:pb-[5.5rem]"
    >
      <div className="relative md:flex md:min-h-[clamp(20rem,27vw,30rem)] md:items-center">
        <Container>
          <Reveal className="md:max-w-[46%]">
            <SectionHeading
              id="solutions-heading"
              eyebrow={eyebrow}
              title={heading}
              accent={accent}
              description={body}
              className="max-w-lg"
            />
          </Reveal>
        </Container>
        <div className="absolute inset-y-0 right-0 -z-10 w-[54%] [mask-image:linear-gradient(to_right,transparent,black_38%)] max-md:hidden">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 899px) 1px, 54vw"
            className="object-cover"
          />
        </div>
      </div>

      <Container className="relative max-md:mt-10">
        <Reveal
          as="ul"
          stagger={0.05}
          className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 min-[1240px]:grid-cols-5 lg:gap-5"
        >
          {offerPoints.map((point) => (
            <li key={point.title} className="flex sm:max-md:last:col-span-2">
              <FeatureCard {...point} stacked />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}

/** What customers say, on white. */
export function Testimonials() {
  const copy = sectionCopy.testimonials;
  return (
    <CollectionSection
      id="testimonials"
      tone="surface"
      eyebrow={copy.eyebrow}
      heading={copy.heading}
      accent={copy.accent}
      description={copy.body}
      items={testimonials}
      getKey={(testimonial) => testimonial.name}
      renderItem={(testimonial) => <TestimonialCard testimonial={testimonial} />}
      columns={4}
      stagger={0.05}
    />
  );
}
