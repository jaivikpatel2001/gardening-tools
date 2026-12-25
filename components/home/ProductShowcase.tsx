import { ProductCard } from "@/components/cards/ProductCard";
import { CollectionSection } from "@/components/sections/CollectionSection";
import type { SectionTone } from "@/components/ui/Section";
import { sectionCopy } from "@/data/home";
import { getChildren, getProductTiles } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { ProductGroupId } from "@/types/content";

const SECTIONS: Record<
  ProductGroupId,
  { id: string; tone: SectionTone; copy: typeof sectionCopy.products | typeof sectionCopy.machinery }
> = {
  hand: { id: "products", tone: "surface", copy: sectionCopy.products },
  machinery: { id: "machinery", tone: "elevated", copy: sectionCopy.machinery },
};

/**
 * One product grid per group: the hand tools and garden care range under
 * "Products", and the machinery range under "Power & Garden Machinery". Both
 * are the same section with a different group and tone, so the two can never
 * drift apart in layout. Every top-level product in the group is listed, with
 * the client's own catalogue photograph where one exists.
 */
export function ProductShowcase({ group }: { group: ProductGroupId }) {
  const { id, tone, copy } = SECTIONS[group];

  return (
    <CollectionSection
      id={id}
      tone={tone}
      eyebrow={copy.eyebrow}
      heading={copy.heading}
      accent={copy.accent}
      description={copy.body}
      cta={copy.cta}
      items={getProductTiles(group)}
      getKey={(tile) => tile.category.slug}
      renderItem={({ category, image, altImage }) => {
        const count = category.items?.length ?? getChildren(category.slug).length;
        return (
          <ProductCard
            href={routes.productCategory(category.slug)}
            title={category.title}
            description={category.description}
            image={image}
            altImage={altImage}
            sizes="(max-width: 743px) 50vw, (max-width: 1127px) 34vw, 20vw"
            meta={count > 0 ? `${count} ${count === 1 ? "type" : "types"}` : undefined}
            fallback={<p className="mt-auto font-heading text-title-lg text-brand-soft">{category.shortTitle}</p>}
          />
        );
      }}
      columns={5}
      stagger={0.04}
    />
  );
}
