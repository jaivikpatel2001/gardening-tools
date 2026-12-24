import type { Metadata } from "next";

import { ConceptOne } from "@/components/concepts/ConceptOne";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 1, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 1",
  robots: { index: false, follow: false },
};

export default function Variant1Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptOne />;
}
