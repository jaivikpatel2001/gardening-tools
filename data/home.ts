import { site } from "@/config/site";
import { routes } from "@/lib/routes";
import type { ImageAsset } from "@/types/content";

/**
 * Copy and media for the Home page's one-off sections: the ones not backed by a
 * repeating collection. Keeping them here means section components stay pure
 * layout, and a copy change never touches a component.
 *
 * The page follows the order the client set in the December 2026 brief: hero,
 * quality tools, products, about, power and garden machinery, brands, what we
 * offer, testimonials, contact. Every photograph on it is a real one, from the
 * client's own sites, and nothing here states a figure the client has not
 * supplied.
 *
 * House style: no em dashes in any visitor-facing string (see CLAUDE.md).
 */

export const heroContent = {
  eyebrow: `Garden machinery and tools, ${site.contact.address.locality}`,
  heading: "Lawn Mowers, Garden Machinery and Hand Tools for Indian Gardens",
  body: `${site.legalName} has supplied, serviced and stocked spares for garden equipment from ${site.contact.address.locality} since ${site.founded}. Landscapers, institutions, housing societies and home gardeners buy from the same counter.`,
  primaryCta: { label: "View Products", href: routes.products },
  secondaryCta: { label: "Send an Enquiry", href: routes.contact },
  /** Three plain facts under the headline. Nothing counted or rounded. */
  facts: [
    { label: "Established", value: site.founded },
    { label: "Based in", value: `${site.contact.address.locality}, ${site.contact.address.region}` },
    { label: "After the sale", value: "Spares and servicing" },
  ],
  image: {
    src: "/images/hero-mower.webp",
    alt: "A Kamlesh rotary electric lawn mower with its grass box fitted, standing on a freshly cut lawn",
  } satisfies ImageAsset,
};

export const qualityContent = {
  eyebrow: "Quality tools",
  heading: "Equipment Specified for Daily Use",
  body: "Everything stocked is chosen for how it holds up through a pre-monsoon summer and six weeks of damp, not for how it looks on a shelf. The four things checked before a product earns a place in the range:",
};

export const aboutContent = {
  eyebrow: "About us",
  heading: `A Garden Tools Business in ${site.contact.address.locality} Since ${site.founded}`,
  paragraphs: [
    `${site.legalName} trades as ${site.name}. The range runs from the khurpi and the hand trowel to roller mowers, brush cutters, chainsaws and spray pumps, with the spares to keep them working.`,
    "Landscapers, institutes, corporates and individual gardeners buy from the same counter, and the range is specified for the ones who use it every day. Advice on choosing, servicing after the sale and spares for machines bought years ago are part of the offer, not an extra.",
  ],
  facts: [
    { label: "Company", value: site.legalName },
    { label: "Trading as", value: site.name },
    { label: "Established", value: site.founded },
    { label: "Location", value: `${site.contact.address.area}, ${site.contact.address.locality}` },
    { label: "Supplies", value: "Garden machinery, hand tools, watering, plant protection" },
    { label: "Serves", value: "Landscapers, institutes, corporates, societies, home gardeners" },
  ],
  cta: { label: "More about the company", href: routes.about },
  image: {
    src: "/images/about-mower.webp",
    alt: "A Kamlesh roller type petrol lawn mower with its grass box beside it on a large lawn",
  } satisfies ImageAsset,
};

export const sectionCopy = {
  products: {
    eyebrow: "Products",
    heading: "Hand Tools and Garden Care",
    body: "Cutting tools, hand tools, watering, planters, plant protection and garden lighting. Every product has its own page.",
    cta: { label: "View All Products", href: routes.products },
  },
  machinery: {
    eyebrow: "Power & garden machinery",
    heading: "Lawn Mowers, Cutters, Saws and Sprayers",
    body: "Mowers by type, brush cutters, chainsaws, hedge trimmers, blowers and spray equipment for lawns, hedges, trees and plots.",
    cta: { label: "View All Products", href: routes.products },
  },
  solutions: {
    eyebrow: "What we offer",
    heading: "Products, Advice, Spares and Servicing",
    body: "Four things to ask us for. Each of them ends in a conversation, not a cart.",
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What Customers Say",
    body: "Verified buyer reviews, reproduced as written.",
  },
  contact: {
    eyebrow: "Contact",
    heading: "Call, Message or Send an Enquiry",
    body: "Say what you are growing, where, and who will be doing the work. Bulk and institutional supply is quoted by enquiry.",
  },
} as const;

/**
 * Which catalogue photograph stands for each product on the Home tiles, as an
 * index into its set in `data/productGallery.ts` (1-based, matching the file
 * name). Chosen by looking at the photographs: the clearest single shot of the
 * product, on a plain ground where one exists. A product not listed here uses
 * its first photograph, and a product with no photographs renders as a
 * typographic tile.
 *
 * `lawn-mowers` and `watering-solutions` are ranges without photographs of
 * their own, so they borrow from the product inside them named here.
 */
export const showcasePhotos: Record<string, { slug?: string; index: number }> = {
  "lawn-mowers": { slug: "rotary-type-electric-lawn-mower", index: 2 },
  "brush-cutters": { index: 4 },
  "chain-saws": { index: 3 },
  "hedge-trimmers": { index: 1 },
  "hedge-shears": { index: 15 },
  "branch-cutters": { index: 6 },
  "cutting-tools": { index: 2 },
  "hand-tools": { index: 2 },
  "sprinklers": { index: 3 },
  "spray-pumps": { index: 3 },
  "watering-solutions": { slug: "watering-cans", index: 1 },
  "plastic-planters-and-stands": { index: 5 },
  "fountain-nozzles": { index: 6 },
  "garden-solar-lights": { index: 6 },
};

/**
 * Figures for the highlights band on the About, Products and Clients pages.
 *
 * Only the labels live here. Every value is counted from the catalogue or
 * derived from the founding year at render time (see `lib/catalogue.ts`), so
 * nothing on the page is a number somebody typed and nobody checked. No
 * customer count, order volume or turnover appears, because none has been
 * supplied.
 */
export const highlightsContent = {
  eyebrow: "At a glance",
  heading: "The Range, in Numbers We Can Stand Behind",
  body: "Counted from the catalogue itself rather than rounded up for a website.",
  labels: {
    years: { label: "Years supplying Indian gardens", description: `Trading from Ahmedabad since ${site.founded}.` },
    categories: { label: "Product categories", description: "Across traditional hand tools and power machinery." },
    productTypes: { label: "Product types listed", description: "Every one of them stocked, not drop-shipped." },
    reach: { label: "Advice, spares and servicing", description: "Supplied across India, handled from one counter." },
  },
  reachValue: "All India",
};
