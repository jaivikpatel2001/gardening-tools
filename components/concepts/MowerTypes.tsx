"use client";

import Image from "next/image";
import { useId, useState } from "react";

import { cn } from "@/lib/cn";
import type { ImageAsset } from "@/types/content";

export interface MowerType {
  label: string;
  note: string;
  image: ImageAsset;
  /** Plain strings, rendered by the server before they reach this component. */
  points: readonly string[];
  href: string;
}

/**
 * Three tabs, one per mower type. A real tablist: arrow keys move between the
 * tabs, the panel is labelled by its tab, and every panel's image is in the
 * document so nothing is fetched on click. The catalogue never crosses into
 * this file; the page hands it plain values.
 */
export function MowerTypes({ types }: { types: readonly MowerType[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  const onKey = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === "ArrowRight" ? index + 1 : event.key === "ArrowLeft" ? index - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const wrapped = (next + types.length) % types.length;
    setActive(wrapped);
    document.getElementById(`${id}-tab-${wrapped}`)?.focus();
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-14">
      <div>
        <div role="tablist" aria-label="Lawn mowers by type" className="flex flex-col border-t border-hairline">
          {types.map((type, i) => (
            <button
              key={type.label}
              id={`${id}-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={i === active}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(event) => onKey(event, i)}
              className={cn(
                "group flex items-baseline gap-5 border-b border-hairline py-5 text-left transition-colors duration-200",
                i === active ? "text-ink" : "text-muted hover:text-ink",
              )}
            >
              <span className="font-heading text-caption font-bold tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1">
                <span className="block font-heading text-title-lg">{type.label}</span>
                <span className="mt-1 block text-body-sm">{type.note}</span>
              </span>
              <span
                aria-hidden="true"
                className={cn("h-2 w-2 rounded-full transition-colors duration-200", i === active ? "bg-brand" : "bg-hairline")}
              />
            </button>
          ))}
        </div>
      </div>

      {types.map((type, i) => (
        <div
          key={type.label}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          className="lg:col-start-2 lg:row-start-1"
        >
          <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-surface-soft">
              <Image src={type.image.src} alt={type.image.alt} fill sizes="(max-width: 743px) 100vw, 30vw" className="object-cover" />
            </div>
            <div className="flex flex-col">
              <ul className="flex flex-col border-t border-hairline">
                {type.points.map((point) => (
                  <li key={point} className="border-b border-hairline py-3 text-body-sm text-body">
                    {point}
                  </li>
                ))}
              </ul>
              <a href={type.href} className="mt-6 text-body-sm font-semibold text-ink underline-offset-4 hover:underline">
                See the {type.label.toLowerCase()} range
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
