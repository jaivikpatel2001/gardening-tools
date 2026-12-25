import {
  Building2,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Cog,
  HardHat,
  Headset,
  Layers,
  MapPin,
  Package,
  Settings,
  ShieldCheck,
  Sprout,
  Star,
  Store,
  Users,
  Wrench,
  Drill,
} from "lucide-react";

import { site } from "@/config/site";
import { routes } from "@/lib/routes";
import type { FeaturePoint, ImageAsset } from "@/types/content";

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
 * `accent` on a heading names the words set in brand green. It is always a
 * substring of `heading`, so the component splits the string rather than the
 * copy being written twice. The December 2026 feedback asked for one phrase
 * per heading, never a whole heading, and that is what these are.
 *
 * House style: no em dashes in any visitor-facing string (see CLAUDE.md).
 */

const ctas = {
  primary: { label: "View Products", href: routes.products },
  secondary: { label: "Send an Enquiry", href: routes.contact },
};

/** The brand film behind the hero. Muted, looped, with the still as poster. */
export const heroFilm = {
  src: "/video/hero.mp4",
  poster: {
    src: "/images/hero-film-poster.webp",
    alt: "A blue Kamlesh roller lawn mower cutting a stripe across a sunlit lawn at golden hour",
  } satisfies ImageAsset,
};

/**
 * The hero: the brand film full-bleed with the headline set into its lower
 * left, and the three Kamlesh mower types indexed beside it. The type names are
 * the names on the manufacturer's own catalogue.
 */
export const heroContent = {
  eyebrow: `Kamlesh Lawn Mowers, stocked and serviced in ${site.contact.address.locality}`,
  /** One line per entry: the breaks are authored, not left to the viewport. */
  headingLines: ["Built to Cut,", "Season After Season"],
  accent: "Season After Season",
  body: `Roller, rotary and manual mowers, brush cutters, hedge trimmers and the hand tools that finish the job. Supplied with spares and service by ${site.legalName} since ${site.founded}.`,
  ctas,
  /** The lawn mower types, in the manufacturer's order. */
  index: ["Rotary electric", "Petrol roller", "Manual"],
  /** The photograph beside the About copy and on the share image. */
  feature: {
    src: "/images/hero-petrol.webp",
    alt: "A Kamlesh petrol roller lawn mower beside its grass box on a striped lawn at sunset",
  } satisfies ImageAsset,
};

export const qualityContent = {
  eyebrow: "Quality tools",
  heading: "Equipment Specified for Daily Use",
  accent: "Daily Use",
  body: "Everything stocked is chosen for how it holds up through a pre-monsoon summer and six weeks of damp, not for how it looks on a shelf. The four things checked before a product earns a place in the range:",
};

export const aboutContent = {
  eyebrow: "About us",
  heading: `A Garden Tools Business in ${site.contact.address.locality} Since ${site.founded}`,
  accent: `Since ${site.founded}`,
  paragraphs: [
    `${site.legalName} trades as ${site.name}. The range runs from the khurpi and the hand trowel to roller mowers, brush cutters, chainsaws and spray pumps, with the spares to keep them working.`,
    "Landscapers, institutes, corporates and individual gardeners buy from the same counter, and the range is specified for the ones who use it every day. Advice on choosing, servicing after the sale and spares for machines bought years ago are part of the offer, not an extra.",
  ],
  facts: [
    { icon: Building2, label: "Company", value: site.legalName },
    { icon: Store, label: "Trading as", value: site.name },
    { icon: CalendarDays, label: "Established", value: site.founded },
    { icon: MapPin, label: "Location", value: `${site.contact.address.area}, ${site.contact.address.locality}` },
    { icon: Package, label: "Supplies", value: "Garden machinery, hand tools, watering, plant protection" },
    { icon: Users, label: "Serves", value: "Landscapers, institutes, corporates, societies, home gardeners" },
  ],
  cta: { label: "More About the Company", href: routes.about },
  image: {
    src: "/images/about-mower.webp",
    alt: "A Kamlesh roller type petrol lawn mower with its grass box beside it on a large lawn",
  } satisfies ImageAsset,
};

/**
 * The icon-led feature band: what buying from this counter actually includes,
 * in six points. Each one is something the business does today; none states a
 * figure, and the brands named are the ones on the brand wall. The brand list
 * and the category count are read from their sources at render time.
 */
export const featureContent = {
  eyebrow: "Why buy from us",
  heading: `${site.tagline}, from One Counter`,
  accent: "Gardening",
  body: `What comes with every product supplied by ${site.legalName}, whether it is a khurpi or a petrol roller mower.`,
  cta: { label: "Talk to Us", href: routes.contact },
  points: [
    {
      title: "Professional Garden Machinery",
      description: "Kamlesh roller, rotary and manual mowers, with brush cutters, hedge trimmers, chainsaws and blowers for the rest of the grounds.",
      icon: Settings,
    },
    {
      title: "Quality Tools and Equipment",
      description: "Chosen for daily commercial work first, which is why the same tools hold up so easily in a terrace garden.",
      icon: ShieldCheck,
    },
    {
      title: "Reliable Performance",
      description: "Machines sold here are serviced here, with blades, chains, seals and handles kept in stock for years after the sale.",
      icon: ChartNoAxesColumnIncreasing,
    },
    {
      title: "Wide Product Range",
      description: "Hand tools, cutting tools, watering, planters, plant protection and garden lighting beside the machinery, every one on its own page.",
      icon: Layers,
    },
    {
      title: "Professional Support",
      description: "Advice on choosing before the sale and a walk through starting, cutting heights and safety at handover, in person or on the phone.",
      icon: Headset,
    },
    {
      title: "Trusted Brands",
      description: "Kamlesh Lawn Mowers, STIHL, Black+Decker, DeWalt and Cub Cadet, supplied with their own spares.",
      icon: Star,
    },
  ] satisfies readonly FeaturePoint[],
};

export const sectionCopy = {
  rail: { label: "Browse the range" },
  products: {
    eyebrow: "Our products",
    heading: "Hand Tools and Garden Care",
    accent: "Garden Care",
    body: "Cutting tools, hand tools, watering, planters, plant protection and garden lighting. Every product has its own page.",
    cta: { label: "View All Products", href: routes.products },
  },
  machinery: {
    eyebrow: "Power & garden machinery",
    heading: "Lawn Mowers, Cutters, Saws and Sprayers",
    accent: "Lawn Mowers",
    body: "Mowers by type, brush cutters, chainsaws, hedge trimmers, blowers and spray equipment for lawns, hedges, trees and plots.",
    cta: { label: "View All Products", href: routes.products },
  },
  solutions: {
    eyebrow: "What we offer",
    heading: "Products, Advice, Spares and Servicing",
    accent: "Spares and Servicing",
    body: "Five things to ask us for. Each of them adds to a longer working life for your tools.",
    image: {
      src: "/images/offer-bench.webp",
      alt: "Gardening gloves, a potted herb, twine and a brush on a sunlit wooden bench",
    } satisfies ImageAsset,
  },
  testimonials: {
    eyebrow: "Testimonials",
    heading: "What Customers Say",
    accent: "Customers",
    body: "Feedback from our customers, partners and dealers.",
  },
  contact: {
    eyebrow: "Get in touch",
    heading: "Call, Message or Send an Enquiry",
    accent: "Send an Enquiry",
    body: "Say what you are growing, where, and what tool or service you are looking for. Our team will guide you with the right option.",
  },
} as const;

/**
 * Which catalogue photograph stands for each product on the Products page and
 * in the Home category rail (the Home grids use `data/showcase.ts`), as an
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
 * The five cards under "What we offer", in the client's own words from the
 * December 2026 brief. The other pages carry the longer `data/solutions.ts`.
 */
export const offerPoints: readonly FeaturePoint[] = [
  {
    icon: Wrench,
    title: "Product Selection",
    description:
      "Tell us your use, your place and the type you prefer, and we will help you choose from the right options.",
  },
  {
    icon: Sprout,
    title: "Garden Setup Assistance",
    description: "Practical help planning layouts, garden care and the right tools for your space and plants.",
  },
  {
    icon: Cog,
    title: "Care & Maintenance",
    description:
      "Demonstrating cleaning, oiling and routine maintenance, plus simple ways to keep your equipment in good condition.",
  },
  {
    icon: HardHat,
    title: "Professional & Bulk Supply",
    description: "Kit and tools for landscapers, housing societies, nurseries and larger institutions.",
  },
  {
    icon: Drill,
    title: "Spares & Servicing",
    description: "Genuine spares and reliable servicing to keep your machines running smoothly for longer.",
  },
];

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
