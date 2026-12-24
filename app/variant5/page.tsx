import type { Metadata } from "next";

import { ConceptFive } from "@/components/concepts/ConceptFive";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 5, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 5",
  robots: { index: false, follow: false },
};

export default function Variant5Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptFive />;
}
