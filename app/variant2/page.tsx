import type { Metadata } from "next";

import { ConceptTwo } from "@/components/concepts/ConceptTwo";
import { enforcePageVisibility } from "@/lib/page-guard";

/** Homepage concept 2, a review page for the client. Gated, noindex, unlisted. */
export const metadata: Metadata = {
  title: "Concept 2",
  robots: { index: false, follow: false },
};

export default function Variant2Page() {
  enforcePageVisibility("heroVariants");
  return <ConceptTwo />;
}
