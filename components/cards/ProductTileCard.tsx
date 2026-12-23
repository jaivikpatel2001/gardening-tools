import Link from "next/link";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { ImagePlate } from "@/components/ui/ImagePlate";
import { routes } from "@/lib/routes";
import type { ProductTile } from "@/types/content";

/**
 * A product tile for the Home page: the client's own catalogue photograph,
 * contained on a white ground, with the product's name and one line under it.
 *
 * Catalogue shots are contained rather than cover-cropped, so a tall mower
 * and a wide pair of shears sit in the same frame without either being cut.
 * A product without a photograph gets a plain typographic plate rather than a
 * stand-in picture of something else. No price, no availability, no purchase
 * control: the whole tile is a link to the product's page.
 */
export function ProductTileCard({ tile }: { tile: ProductTile }) {
  const { category, image } = tile;

  return (
    <Link
      href={routes.productCategory(category.slug)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface transition-[border-color,box-shadow] duration-200 hover:border-hairline-strong hover:shadow-hover"
    >
      {image ? (
        <ImagePlate
          image={image}
          ratio="4/3"
          radius="none"
          sizes="(max-width: 743px) 100vw, (max-width: 1127px) 50vw, 25vw"
          zoomOnHover={false}
          className="bg-white"
          imageClassName="object-contain p-4"
        />
      ) : (
        <div aria-hidden="true" className="flex aspect-[4/3] items-end bg-surface-elevated p-5">
          <p className="font-heading text-title-lg text-muted-soft">{category.shortTitle}</p>
        </div>
      )}

      <div className="flex flex-1 flex-col border-t border-hairline p-5">
        <h3 className="text-title-sm text-ink">{category.title}</h3>
        <p className="mt-1.5 flex-1 text-body-sm text-muted">{category.description}</p>
        <ArrowLink asText className="mt-4">
          View
        </ArrowLink>
      </div>
    </Link>
  );
}
