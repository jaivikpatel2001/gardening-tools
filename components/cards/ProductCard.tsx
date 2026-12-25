import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

interface ProductCardProps {
  href: string;
  title: string;
  description: string;
  /** The group the product belongs to, set small above the title. */
  eyebrow?: string;
  /** A line mark set beside the title, in brand green. */
  icon?: LucideIcon;
  image?: ImageAsset;
  /**
   * A second genuine photograph of the same range. On a hover-capable device
   * it crossfades in over the first; where there is none the first photograph
   * eases in a little instead. Never a picture of something else.
   */
  altImage?: ImageAsset;
  /** Catalogue shots are contained on a 4:3 white plate; artwork made for the card fills a 3:2 one. */
  fit?: "contain" | "cover";
  sizes: string;
  /** A short line set as a chip on the photograph, for example "6 product types". */
  meta?: ReactNode;
  /** Stands in for the photograph when a product has not been shot yet. */
  fallback: ReactNode;
}

const PHOTO =
  "object-center transition-[opacity,scale] duration-500 ease-[var(--ease-organic)] motion-reduce:transition-none";

/**
 * The one product card, on Home and on the Products page.
 *
 * The whole card is a link. The plate is a fixed ratio on pure white in
 * both themes, and a contained photograph is multiplied onto it, so the client's
 * catalogue shots, taken on whites and greys that never quite match, all sit
 * on the same ground and the grid reads as one set. On hover the border and
 * the title turn green, and the photograph crossfades
 * to its second angle; nothing lifts, because the client asked for no lifts.
 * There is no "view" button: the card is the link, and a button inside a link
 * would only say so twice.
 * Hover styles only exist behind `(hover: hover)`, so a phone never shows a
 * stuck hover state after a tap.
 *
 * No price, no availability, no purchase control, here or anywhere.
 */
export function ProductCard({
  href,
  title,
  description,
  eyebrow,
  icon: Icon,
  image,
  altImage,
  fit = "contain",
  sizes,
  meta,
  fallback,
}: ProductCardProps) {
  const fitClass = fit === "contain" ? "object-contain p-3 mix-blend-multiply" : "object-cover";

  return (
    <Link
      href={href}
      className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface outline-offset-4 transition-[border-color,box-shadow] duration-200 hover:border-brand hover:shadow-hover"
    >
      {image ? (
        <div className={cn("relative overflow-hidden border-b border-hairline bg-white", fit === "contain" ? "aspect-[4/3]" : "aspect-[3/2]")}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={sizes}
            className={cn(PHOTO, fitClass, altImage ? "group-hover:opacity-0" : "group-hover:scale-[1.04]")}
          />
          {altImage ? (
            <Image
              src={altImage.src}
              alt=""
              fill
              sizes={sizes}
              loading="lazy"
              className={cn(PHOTO, fitClass, "scale-[1.03] opacity-0 group-hover:scale-100 group-hover:opacity-100")}
            />
          ) : null}
          {meta ? (
            <p className="absolute left-2.5 top-2.5 rounded-full border border-hairline bg-surface px-2 py-0.5 text-caption-sm font-semibold text-muted">
              {meta}
            </p>
          ) : null}
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={cn(
            "flex flex-col justify-between border-b border-hairline p-4",
            fit === "contain" ? "aspect-[4/3] bg-surface-tint" : "aspect-[3/2]",
          )}
        >
          {fallback}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4">
        {eyebrow ? <p className="text-eyebrow uppercase text-brand-soft">{eyebrow}</p> : null}
        <h3
          className={cn(
            "flex items-start gap-2.5 text-title-sm text-ink transition-colors duration-200 group-hover:text-brand",
            eyebrow && "mt-1.5",
          )}
        >
          {Icon ? <Icon aria-hidden="true" className="mt-px h-[22px] w-[22px] shrink-0 text-brand max-sm:hidden" strokeWidth={1.6} /> : null}
          {title}
        </h3>
        <p className="mt-1 text-caption text-muted">{description}</p>
      </div>
    </Link>
  );
}
