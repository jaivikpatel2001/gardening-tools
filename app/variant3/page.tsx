import type { Metadata } from "next";

import { ConceptThree } from "@/components/concepts/ConceptThree";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 3, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 3",
  robots: { index: false, follow: false },
};

export default function Variant3Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptThree />;
}
