import type { Solution } from "@/types/content";

/**
 * Solution card: an icon, a title, what it is and who it is for.
 *
 * Deliberately not a link. There is no Services page and no service detail
 * route, so the card states what is offered and the section's own call to
 * action carries the visitor to an enquiry. A card that linked nowhere useful
 * would be worse than a card that does not link at all.
 */
export function SolutionCard({ solution }: { solution: Solution }) {
  const Icon = solution.icon;

  return (
    <article className="flex h-full w-full flex-col rounded-lg border border-hairline bg-surface p-6">
      <span
        aria-hidden="true"
        className="grid h-11 w-11 place-items-center rounded-md border border-hairline bg-surface-elevated text-ink"
      >
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </span>

      <h3 className="mt-5 text-title-md text-ink">{solution.title}</h3>
      <p className="mt-2 flex-1 text-body-sm text-muted">{solution.description}</p>
      <p className="mt-5 border-t border-hairline pt-4 text-caption text-muted">
        <span className="font-semibold text-ink">For</span> {solution.audience}
      </p>
    </article>
  );
}
