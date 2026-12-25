import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Small uppercase section label. Set in brand green with a short green rule to
 * its left, which is the one small place every section carries the brand
 * colour; the heading beside it stays black with a single green phrase. No
 * icons, no pills, no badges.
 */
export function Eyebrow({
  children,
  className,
  tone = "brand",
}: {
  children: ReactNode;
  className?: string;
  tone?: "brand" | "on-band";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-eyebrow uppercase",
        tone === "brand" ? "text-brand-soft" : "text-on-band-accent",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-current" />
      {children}
    </p>
  );
}
