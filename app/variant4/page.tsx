import type { Metadata } from "next";

import { ConceptFour } from "@/components/concepts/ConceptFour";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 4, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 4",
  robots: { index: false, follow: false },
};

export default function Variant4Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptFour />;
}
