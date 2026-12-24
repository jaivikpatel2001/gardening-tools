import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ArrowLink } from "@/components/ui/ArrowLink";
import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

interface ProductCardProps {
  href: string;
  title: string;
  description: string;
  /** The group the product belongs to, set small above the title. */
  eyebrow?: string;
  image?: ImageAsset;
  /**
   * A second genuine photograph of the same range. On a hover-capable device
   * it crossfades in over the first; where there is none the first photograph
   * eases in a little instead. Never a picture of something else.
   */
  altImage?: ImageAsset;
  /** Catalogue shots are contained on white; scenes are covered. */
  fit?: "contain" | "cover";
  sizes: string;
  /** A short line between the description and the call to action. */
  meta?: ReactNode;
  /** Stands in for the photograph when a product has not been shot yet. */
  fallback: ReactNode;
  cta: string;
}

const PHOTO =
  "object-center transition-[opacity,scale] duration-500 ease-[var(--ease-organic)] motion-reduce:transition-none";

/**
 * The one product card, on Home and on the Products page.
 *
 * The whole card is a link. The plate keeps a fixed 4:3 so every card in a
 * grid is the same height whatever the photograph; the photograph moves on
 * hover and nothing else does, because the client asked for no lifts. Hover
 * styles only exist behind `(hover: hover)`, so a phone never shows a stuck
 * hover state after a tap: it gets the first photograph, the copy and the
 * call to action, which is everything a tap needs.
 *
 * No price, no availability, no purchase control, here or anywhere.
 */
export function ProductCard({
  href,
  title,
  description,
  eyebrow,
  image,
  altImage,
  fit = "contain",
  sizes,
  meta,
  fallback,
  cta,
}: ProductCardProps) {
  const fitClass = fit === "contain" ? "object-contain p-4" : "object-cover";

  return (
    <Link
      href={href}
      className="group flex h-full w-full flex-col overflow-hidden rounded-lg border border-hairline bg-surface outline-offset-4 transition-[border-color,box-shadow] duration-200 hover:border-hairline-strong hover:shadow-hover"
    >
      {image ? (
        <div className={cn("relative aspect-[4/3] overflow-hidden", fit === "contain" ? "bg-white" : "bg-surface-soft")}>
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
        </div>
      ) : (
        <div aria-hidden="true" className="flex aspect-[4/3] flex-col justify-between bg-surface-elevated p-5">
          {fallback}
        </div>
      )}

      <div className="flex flex-1 flex-col border-t border-hairline p-5">
        {eyebrow ? <p className="text-eyebrow uppercase text-muted">{eyebrow}</p> : null}
        <h3 className={cn("text-title-sm text-ink transition-colors duration-200 group-hover:text-brand", eyebrow && "mt-2.5")}>
          {title}
        </h3>
        <p className="mt-1.5 flex-1 text-body-sm text-muted">{description}</p>
        {meta ? <p className="mt-4 text-caption text-muted">{meta}</p> : null}
        <ArrowLink asText className="mt-4">
          {cta}
        </ArrowLink>
      </div>
    </Link>
  );
}
