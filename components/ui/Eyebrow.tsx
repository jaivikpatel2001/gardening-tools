import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

/**
 * Small uppercase section label, set in grey so that the only green on a page
 * is the action. The short rule to its left is its one flourish: no icons, no
 * pills, no badges.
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
        tone === "brand" ? "text-label" : "text-on-band-muted",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-px w-6 shrink-0", tone === "brand" ? "bg-hairline-strong" : "bg-on-band-muted/50")}
      />
      {children}
    </p>
  );
}
