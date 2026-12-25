import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type SectionTone = "canvas" | "surface" | "warm" | "elevated" | "soft" | "tint" | "band" | "band-soft" | "ink";

const TONE_CLASS: Record<SectionTone, string> = {
  canvas: "bg-canvas text-body",
  surface: "bg-surface text-body",
  warm: "bg-surface-warm text-body",
  elevated: "bg-surface-elevated text-body",
  soft: "bg-surface-soft text-body",
  /** The pale green wash for a feature section: a tint of the brand green, never the green itself. */
  tint: "bg-surface-tint text-body",
  band: "bg-band text-on-band",
  "band-soft": "bg-band-soft text-on-band-soft",
  /** Neutral near-black, the same in both themes: the showroom ground for the machinery. */
  ink: "bg-band-ink text-white",
};

/** Tones on which type is set in the on-band colours rather than ink and grey. */
export function isDarkTone(tone: SectionTone): boolean {
  return tone === "band" || tone === "ink";
}

/**
 * Section shell. `tone` is the only way a section sets its background, which is
 * what keeps the alternating rhythm down the page auditable in one place
 * (see `app/page.tsx`) rather than scattered across twelve components.
 */
export function Section({
  children,
  id,
  tone = "canvas",
  size = "default",
  className,
  labelledBy,
}: {
  children: ReactNode;
  id?: string;
  tone?: SectionTone;
  size?: "default" | "lg" | "none";
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn(
        "relative isolate",
        TONE_CLASS[tone],
        size === "default" && "section-y",
        size === "lg" && "section-y-lg",
        className,
      )}
    >
      {children}
    </section>
  );
}
