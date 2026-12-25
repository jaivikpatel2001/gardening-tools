import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/cn";

/**
 * A line icon on a pale green disc beside a title and a sentence, in a thin
 * border. Shared by the four quality checks, the six reasons to buy here and
 * the five things on offer, so the grids cannot drift apart. `stacked` puts the
 * icon above the title, for a narrow column.
 */
export function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
  stacked = false,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  /** "01" to "04", set small and green above the title. */
  index?: string;
  stacked?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full rounded-xl border border-hairline bg-surface p-6 shadow-card",
        stacked
          ? "flex-col gap-5 transition-[border-color,box-shadow] duration-200 hover:border-brand hover:shadow-hover"
          : "gap-5 lg:p-7",
      )}
    >
      <span
        aria-hidden="true"
        className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-surface-tint text-brand xl:h-16 xl:w-16"
      >
        <Icon className="h-7 w-7 xl:h-8 xl:w-8" strokeWidth={1.6} />
      </span>
      <div>
        {index ? <span className="font-heading text-caption font-bold tabular-nums text-brand">{index}</span> : null}
        <h3 className="text-title-md text-ink">{title}</h3>
        <p className="mt-2 text-body-sm text-body">{description}</p>
      </div>
    </div>
  );
}
