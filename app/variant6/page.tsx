import type { Metadata } from "next";

import { ConceptSix } from "@/components/concepts/ConceptSix";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 6, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 6",
  robots: { index: false, follow: false },
};

export default function Variant6Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptSix />;
}
