import type { ReactNode } from "react";

/**
 * A heading with one phrase set in brand green.
 *
 * The December 2026 feedback asked for selected words in green, never whole
 * headings. `accent` is a substring of `text`, named once beside the copy in
 * `data/`, so the words are never typed twice and a copy change cannot leave
 * the highlight pointing at a phrase that no longer exists: an accent that is
 * not found renders the heading plain rather than throwing.
 *
 * On a light surface the phrase is the brand green; on a deep or dark band it
 * is `on-band-accent`, the one green that clears AA there.
 */
export function Accent({
  text,
  accent,
  tone = "default",
}: {
  text: string;
  accent?: string;
  tone?: "default" | "on-band";
}): ReactNode {
  if (!accent) return text;
  const at = text.indexOf(accent);
  if (at === -1) return text;

  return (
    <>
      {text.slice(0, at)}
      <span className={tone === "on-band" ? "text-on-band-accent" : "text-brand"}>{accent}</span>
      {text.slice(at + accent.length)}
    </>
  );
}
