import { SolutionCard } from "@/components/cards/SolutionCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { sectionCopy } from "@/data/home";
import { solutions } from "@/data/solutions";
import { testimonials } from "@/data/testimonials";

/**
 * The two collection-backed Home sections that are plain grids of cards: what
 * we offer, and what customers say. Thin bindings of copy, data and card to
 * the shared `CollectionSection`. The offer sits on the pale green tint, the
 * reviews on white, so neither shares a surface with its neighbour.
 */

export function SolutionsPreview() {
  const copy = sectionCopy.solutions;
  return (
    <CollectionSection
      id="solutions"
      tone="tint"
      eyebrow={copy.eyebrow}
      heading={copy.heading}
      accent={copy.accent}
      description={copy.body}
      items={solutions}
      getKey={(solution) => solution.slug}
      renderItem={(solution) => <SolutionCard solution={solution} />}
      columns={4}
      stagger={0.05}
    />
  );
}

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
