import {
  Droplets,
  Fan,
  Flower2,
  Fence,
  Leaf,
  Scissors,
  Shovel,
  Slice,
  SprayCan,
  Sprout,
  Sun,
  Tractor,
  TreeDeciduous,
  Waves,
  Wheat,
  Wind,
  Axe,
  type LucideIcon,
} from "lucide-react";

import type { ImageAsset } from "@/types/content";

/**
 * The picture and the mark each product carries on the Home page grids.
 *
 * Every product shown is the client's own catalogue photograph on plain white,
 * cut out of its ground by `scripts/compose-showcase.py`. The client turned
 * down a garden setting behind the products, so white is the only ground.
 * Pesticides and fertilisers have never been photographed, so that card shows
 * its icon. Never swap in a generated picture of a product.
 *
 * The Products page and the product pages keep the untouched catalogue shots.
 */
export const showcaseTiles: Record<string, { image?: ImageAsset; icon: LucideIcon }> = {
  "branch-cutters": tile("branch-cutters", "Long-handled branch cutter with orange collars and black grips", Slice),
  "hedge-shears": tile("hedge-shears", "Hedge shear with wooden handles and steel blades, open", Scissors),
  "sprinklers": tile("sprinklers", "Yellow four-arm rotating sprinkler with black nozzles", Droplets),
  "plastic-planters-and-stands": tile("plastic-planters-and-stands", "Three terracotta-coloured plastic planters with saucers", Flower2),
  "cutting-tools": tile("cutting-tools", "Curved pruning saw with an orange handle", Axe),
  "hand-tools": tile("hand-tools", "Five garden trowels with red and wooden handles, side by side", Shovel),
  "watering-solutions": tile("watering-solutions", "Green five litre watering can with a red and yellow rose", Waves),
  "pesticides-and-fertilisers": { icon: Leaf },
  "fountain-nozzles": tile("fountain-nozzles", "Three chrome fountain nozzles in increasing sizes", Sprout),
  "garden-solar-lights": tile("garden-solar-lights", "Solar path light with a turquoise mosaic shade", Sun),

  "lawn-mowers": tile("lawn-mowers", "Blue Kamlesh rotary electric lawn mower with its grass box", Tractor),
  "brush-cutters": tile("brush-cutters", "Petrol brush cutter with bicycle handles and an orange guard", Wheat),
  "chain-saws": tile("chain-saws", "STIHL petrol chainsaw in orange and grey", TreeDeciduous),
  "hedge-trimmers": tile("hedge-trimmers", "Petrol hedge trimmer with a long double-sided blade", Fence),
  "mist-blowers-and-sprayers": tile("mist-blowers-and-sprayers", "STIHL backpack mist blower with a white tank and a long nozzle", Wind),
  "blowers": tile("blowers", "Yellow garden blower, with its vacuum bag attachment behind", Fan),
  "spray-pumps": tile("spray-pumps", "Blue knapsack spray pump with its lance and hose", SprayCan),
};

/** The three machines on a strip of lawn, beside the machinery heading. */
export const machineryBanner: ImageAsset = {
  src: "/images/showcase/machinery-banner.webp",
  alt: "A blue Kamlesh lawn mower, a STIHL chainsaw and a STIHL mist blower standing on grass",
};

function tile(slug: string, alt: string, icon: LucideIcon) {
  return { image: { src: `/images/showcase/${slug}.webp`, alt }, icon };
}
