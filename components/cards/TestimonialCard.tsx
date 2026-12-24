import type { Testimonial } from "@/types/content";

/**
 * A customer's words and nothing else: no portrait, no stars, no badges, no
 * hover state. The quote is the whole point, and the card gets out of its way.
 */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-hairline bg-surface p-6">
      <blockquote className="flex-1 text-body-md text-body">&ldquo;{testimonial.quote}&rdquo;</blockquote>

      <figcaption className="mt-6 border-t border-hairline pt-4">
        <span className="block font-body text-[1.0625rem] font-semibold text-ink">{testimonial.name}</span>
        <span className="block text-caption text-muted">{testimonial.source}</span>
      </figcaption>
    </figure>
  );
}
