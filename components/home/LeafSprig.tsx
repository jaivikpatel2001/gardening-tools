import Image from "next/image";

import { cn } from "@/lib/cn";

/** Written out in full: Tailwind only sees literal class names. */
const CORNER = {
  "bottom-left": "-bottom-6 left-0 h-56",
  /** Inside the section's bottom padding, for a column whose copy runs all the way down. */
  "bottom-left-small": "-bottom-8 left-0 h-28",
  "top-right": "-top-10 right-0 h-64 rotate-180",
  "bottom-right": "-bottom-8 right-0 h-48 -scale-x-100",
} as const;

/**
 * A real bay sprig reaching in from one corner of a section, clear of the
 * copy. A photograph, not line art, and only where the page is wide enough for
 * it to have a margin of its own. The section must be `overflow-hidden`.
 */
export function LeafSprig({ corner = "bottom-left" }: { corner?: keyof typeof CORNER }) {
  return (
    <Image
      src="/images/showcase/leaf-sprig.webp"
      alt=""
      width={440}
      height={640}
      className={cn("pointer-events-none absolute -z-10 w-auto select-none max-lg:hidden", CORNER[corner])}
    />
  );
}
