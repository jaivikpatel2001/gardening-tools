import { ProductTileCard } from "@/components/cards/ProductTileCard";
import { CollectionSection } from "@/components/sections/CollectionSection";
import { sectionCopy } from "@/data/home";
import { getProductTiles } from "@/lib/catalogue";
import type { ProductGroupId } from "@/types/content";

const SECTIONS: Record<ProductGroupId, { id: string; copy: typeof sectionCopy.products | typeof sectionCopy.machinery }> = {
  hand: { id: "products", copy: sectionCopy.products },
  machinery: { id: "machinery", copy: sectionCopy.machinery },
};

/**
 * One product grid per group: the hand tools and garden care range under
 * "Products", and the machinery range under "Power & Garden Machinery". Both
 * are the same section with a different group, so the two can never drift
 * apart in layout. Every top-level product in the group is listed, with the
 * client's own catalogue photograph where one exists.
 */
export function ProductShowcase({ group }: { group: ProductGroupId }) {
  const { id, copy } = SECTIONS[group];

  return (
    <CollectionSection
      id={id}
      tone="surface"
      eyebrow={copy.eyebrow}
      heading={copy.heading}
      description={copy.body}
      cta={copy.cta}
      items={getProductTiles(group)}
      getKey={(tile) => tile.category.slug}
      renderItem={(tile) => <ProductTileCard tile={tile} />}
      columns={4}
      stagger={0.04}
    />
  );
}
