import { site } from "@/config/site";
import { heroContent } from "@/data/home";
import { routes } from "@/lib/routes";
import type { ImageAsset } from "@/types/content";

/**
 * Copy that differs between the five homepage concepts under review at
 * `/variant1` to `/variant5`. Everything the concepts share (the quality
 * points, the about copy, the solutions, the reviews, the catalogue) comes
 * from its usual file; only the voice of each concept lives here.
 *
 * Nothing states a figure the client has not supplied. House style: no em
 * dashes in any visitor-facing string.
 */

const ctas = {
  primary: { label: "View Products", href: routes.products },
  secondary: { label: "Send an Enquiry", href: routes.contact },
};

/** The brand film behind concepts 1 and 4, and the home page. */
export const heroFilm = {
  src: "/video/hero.mp4",
  poster: {
    src: "/images/hero-film-poster.webp",
    alt: "A blue Kamlesh roller lawn mower cutting a stripe across a sunlit lawn at golden hour",
  } satisfies ImageAsset,
};

/** 1. Cinematic machinery brand. Dark, full-width, the film first. */
export const cinematic = {
  eyebrow: `Kamlesh Lawn Mowers, stocked and serviced in ${site.contact.address.locality}`,
  headingLines: ["Built to Cut,", "Season After Season"],
  body: `Roller, rotary and manual mowers, brush cutters, hedge trimmers and the hand tools that finish the job. Supplied with spares and service by ${site.legalName} since ${site.founded}.`,
  ctas,
  index: heroContent.scenes.map((scene) => scene.label),
  about: {
    eyebrow: "The company",
    heading: `One Counter in ${site.contact.address.locality} Since ${site.founded}`,
  },
  machinery: {
    eyebrow: "Power and garden machinery",
    heading: "Three Ways to Cut a Lawn",
    body: "Every Kamlesh mower is one of three machines. Which one is right depends on the lawn, not the budget.",
  },
};

/** 2. Premium industrial catalogue. Structured, product first, category led. */
export const catalogue = {
  eyebrow: `Garden machinery and tools, ${site.contact.address.locality}`,
  headingLines: ["The Right Tool for", "Every Lawn, Hedge and Bed"],
  body: heroContent.body,
  ctas,
  browse: "Browse by category",
  feature: heroContent.scenes[1],
  applications: {
    eyebrow: "Where it works",
    heading: "Tools for Every Kind of Green Space",
    body: "The same counter supplies a terrace garden and a sports ground. These are the places the range is specified for.",
    items: [
      { title: "Bungalow and villa lawns", note: "Rotary electric mowers, hedge shears, watering" },
      { title: "Housing societies", note: "Roller mowers, brush cutters, blowers for common gardens" },
      { title: "Sports turf and institutions", note: "Petrol roller mowers, spares and servicing" },
      { title: "Farms, orchards and nurseries", note: "Chainsaws, spray pumps, cutting and hand tools" },
      { title: "Terraces and balconies", note: "Planters, hand tools, watering cans and sprinklers" },
      { title: "Resorts and corporate campuses", note: "The full machinery range with after-sales support" },
    ],
  },
};

/** 3. Modern engineering and performance. Technical, annotated, bold. */
export const engineering = {
  eyebrow: "Garden machinery, specified",
  headingLines: ["Engineered for", "the Indian Lawn"],
  body: "Cylinder and rotary cuts, three power sources, and spares on the shelf for machines bought years ago. The range is chosen for daily work in heat, dust and monsoon damp.",
  ctas,
  closeUp: heroContent.closeUp.image,
  /** Callouts on the cylinder photograph. Positions are percentages of the plate. */
  callouts: [
    { n: "01", label: "Five-blade cutting cylinder", x: 50, y: 78 },
    { n: "02", label: "Fixed bottom blade", x: 36, y: 90 },
    { n: "03", label: "Drive wheels", x: 86, y: 66 },
  ],
  matrix: {
    eyebrow: "Power and garden machinery",
    heading: "Every Machine, by Power Source",
    body: "Read across to see how each machine is driven. A blank cell means that version is not in the range.",
  },
};

/** 4. Outdoor and garden lifestyle. Warm, photographic, places before products. */
export const outdoor = {
  eyebrow: "Garden machinery for real gardens",
  headingLines: ["For Lawns", "That Get Used"],
  body: "Bungalow gardens, society lawns, school grounds and farm plots. Machinery and tools chosen for the way Indian gardens are actually kept, and supported after the sale.",
  ctas,
  scenes: heroContent.scenes,
  places: {
    eyebrow: "Out in the garden",
    heading: "Where the Range Earns Its Keep",
    items: [
      {
        title: "The evening lawn",
        body: "A rotary electric mower on a bungalow lawn, run after the heat has gone out of the day.",
        image: heroContent.scenes[0].image,
      },
      {
        title: "The striped ground",
        body: "A petrol roller mower on sports turf, where the roller lays the stripe and the cylinder keeps the cut even.",
        image: heroContent.scenes[1].image,
      },
      {
        title: "The quiet patch",
        body: "A manual mower for the small lawn that needs no power, no cable and no fuel.",
        image: heroContent.scenes[2].image,
      },
    ],
  },
};

/** 5. Editorial machinery experience. Asymmetric, typographic, numbered. */
export const editorial = {
  issue: `No. 01, ${site.contact.address.locality}`,
  eyebrow: `${site.legalName}, since ${site.founded}`,
  heading: site.tagline,
  standfirst: `Lawn mowers, garden machinery and hand tools from one ${site.contact.address.locality} counter: the khurpi and the roller mower, the secateurs and the chainsaw, and the spares that keep them working.`,
  ctas,
  portrait: heroContent.scenes[1].image,
  inset: heroContent.closeUp.image,
  chapters: [
    { n: "I", title: "Quality" },
    { n: "II", title: "Products" },
    { n: "III", title: "The company" },
    { n: "IV", title: "Lawn mowers" },
    { n: "V", title: "Machinery" },
    { n: "VI", title: "What we offer" },
  ],
};

/** Concept 6: the range as an interactive trade catalogue. */
export const brochure = {
  eyebrow: `Garden machinery and tools, ${site.contact.address.locality}`,
  headingLines: ["Every Machine,", "Page by Page"],
  body: `Kamlesh lawn mowers, brush cutters, hedge trimmers and the hand tools behind them, laid out the way a trade catalogue is: one product to a spread, the photograph on the left and what matters on the right. Supplied with spares and service by ${site.legalName} since ${site.founded}.`,
  hint: "Drag a page corner, use the arrows, or press the arrow keys to turn.",
  ctas,
  cover: {
    title: "Product Catalogue",
    front: [site.legalName, `${site.contact.address.locality}, since ${site.founded}`],
    back: [site.legalName, ...site.contact.phones.map((phone) => phone.number), site.contact.email],
  },
  closing: {
    eyebrow: "End of the catalogue",
    heading: "Not sure which one?",
    body: "Tell us the site, the grass and who will be doing the work, and we will specify the kit for it.",
    cta: ctas.secondary,
  },
  about: {
    eyebrow: "About us",
    heading: `From One Counter in ${site.contact.address.locality}`,
  },
};
