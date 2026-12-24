import { CinematicHero } from "@/components/concepts/ConceptOne";
import { CatalogueBody } from "@/components/concepts/ConceptTwo";

/**
 * Home: the brand film hero from concept 1 over the structured catalogue body
 * from concept 2, the combination the client asked for in the December 2026
 * redesign brief. The six concepts stay on `/variant1` to `/variant6` for
 * review while the switchboard key is on; concept 6 reuses this body under
 * its own hero and brand section.
 */
export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <CatalogueBody />
    </>
  );
}
