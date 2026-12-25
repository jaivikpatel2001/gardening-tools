import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { sectionCopy } from "@/data/home";
import { getProductTiles } from "@/lib/catalogue";
import { routes } from "@/lib/routes";

/**
 * The whole range, one click from the top of the page: a strip of every
 * top-level product with its catalogue photograph, machinery first, under the
 * hero. Scrolls sideways on a phone and sits in one row on a desktop. A
 * product without a photograph keeps its place with an empty plate.
 */
export function CategoryRail() {
  const tiles = [...getProductTiles("machinery"), ...getProductTiles("hand")];

  return (
    <nav aria-label={sectionCopy.rail.label} className="border-b border-hairline bg-surface">
      <Container>
        <ul className="-mx-4 flex gap-px overflow-x-auto px-4 py-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {tiles.map(({ category, image }) => (
            <li key={category.slug} className="shrink-0">
              <Link
                href={routes.productCategory(category.slug)}
                className="group flex items-center gap-3 rounded-md px-3 py-2 text-body-sm text-ink transition-colors duration-200 hover:bg-surface-tint hover:text-brand"
              >
                <span className="relative size-10 shrink-0 overflow-hidden rounded-sm border border-hairline bg-white">
                  {image ? <Image src={image.src} alt="" fill sizes="40px" className="object-contain p-1" /> : null}
                </span>
                <span className="whitespace-nowrap font-semibold">{category.shortTitle}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
