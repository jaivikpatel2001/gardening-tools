import { Quote } from "lucide-react";

import type { Testimonial } from "@/types/content";

/**
 * A customer's words under a green quotation mark and nothing else: no
 * portrait, no stars, no hover state. The quote is the whole point, and the
 * card gets out of its way.
 */
export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full w-full flex-col rounded-xl border border-hairline bg-surface p-6 shadow-card lg:p-7">
      <Quote aria-hidden="true" className="size-7 shrink-0 rotate-180 fill-current text-brand" strokeWidth={0} />
      <blockquote className="mt-4 flex-1 text-body-md text-body">&ldquo;{testimonial.quote}&rdquo;</blockquote>

      <figcaption className="mt-6 border-t border-hairline pt-5">
        <span className="block font-body text-[1.125rem] font-bold text-ink">{testimonial.name}</span>
        <span className="mt-0.5 block text-caption text-muted">{testimonial.source}</span>
      </figcaption>
    </figure>
  );
}
