import { site } from "@/config/site";
import { filmFrames } from "@/data/filmFrames";
import { heroContent } from "@/data/home";
import type { ImageAsset } from "@/types/content";

/**
 * Copy and footage for the scrubbed cutting-cylinder film, used by the
 * engineering concept (`/variant3`) as its "scissor cut" section. The clip is
 * generated from one of Kamlesh Lawn Mowers' own product photographs and cut
 * into frames by `scripts/extract-frames.mjs`; the frame count comes from that
 * manifest, never from here.
 *
 * House style: no em dashes in any visitor-facing string.
 */

const ctas = {
  primary: heroContent.primaryCta,
  secondary: heroContent.secondaryCta,
};

export interface FilmCaption {
  /** Scroll progress across the track, 0 to 1, during which this caption shows. */
  from: number;
  to: number;
  eyebrow: string;
  heading: string;
  body?: string;
}

export const scrubHero = {
  film: filmFrames.cylinder,
  poster: {
    src: "/images/hero-cylinder.webp",
    alt: "Close-up of a Kamlesh mower's cutting cylinder in motion, throwing clippings through low sunlight",
  } satisfies ImageAsset,
  /** Four screens of scroll. The film holds on its first frame while the opening is read, then runs. */
  screens: 4,
  map: [
    [0, 0],
    [0.14, 0],
    [0.86, 1],
    [1, 1],
  ] as const,
  opening: {
    from: 0,
    to: 0.18,
    eyebrow: heroContent.eyebrow,
    heading: "Cut Like a Pair of Shears",
    body: `Roller, rotary and manual mowers from Kamlesh Lawn Mowers, stocked and serviced in ${site.contact.address.locality} by ${site.legalName} since ${site.founded}.`,
  },
  captions: [
    {
      from: 0.26,
      to: 0.48,
      eyebrow: "01  The cylinder",
      heading: "Five blades in a spiral",
      body: "The cylinder turns as the mower rolls, each blade sweeping the grass against a fixed bottom blade.",
    },
    {
      from: 0.54,
      to: 0.76,
      eyebrow: "02  The cut",
      heading: "A scissor action, not a tear",
      body: "It is the cut that leaves sports turf and formal lawns even and striped, and the reason the cylinder is the part worth looking after.",
    },
  ] satisfies FilmCaption[],
  closing: {
    from: 0.82,
    to: 1,
    eyebrow: "The range",
    heading: "Lawn Mowers for Every Indian Lawn",
    body: "Manual, electric and petrol, with the spares and servicing to keep them cutting.",
  },
  ctas,
};
