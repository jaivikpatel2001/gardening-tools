import type { Testimonial } from "@/types/content";

/**
 * Customer reviews, word for word.
 *
 * These four are the verified-buyer reviews published on kamleshlawnmower.com,
 * the manufacturer's own site, which the client named as the reference for
 * product information in the December 2026 brief. They replace the invented
 * placeholder quotes and generated portraits the site carried before. Nothing
 * is added to them: no portrait, no star count, no role or city the reviewer
 * did not give. Replace or extend only with quotes the client has permission
 * to publish. "Devang Vyas" is the spelling the client gave on 25 December 2026.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Excellent products of garden tools and super customer support after sale. Quality lawn mowers.",
    name: "Sachin Valand",
    source: "Verified Buyer Review",
  },
  {
    quote: "Best lawn mower for India. No maintenance, good price.",
    name: "Shashi Panchal",
    source: "Verified Buyer Review",
  },
  {
    quote: "Good place for buying a new lawn mower machine and repairing.",
    name: "DS Patel",
    source: "Verified Buyer Review",
  },
  {
    quote: "100% satisfactory service with top-quality products.",
    name: "Devang Vyas",
    source: "Verified Buyer Review",
  },
];
