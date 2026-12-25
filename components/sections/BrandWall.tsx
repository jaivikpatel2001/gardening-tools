import Image from "next/image";

import { LeafSprig } from "@/components/home/LeafSprig";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMarks, brandWall } from "@/data/clients";
import { cn } from "@/lib/cn";

/**
 * The manufacturer brands the business stocks, on Home and on the Clients page:
 * one white strip with a thin rule between marks, folding to three and then
 * two across.
 *
 * Third-party trademarks, so each mark is placed rather than treated: contained
 * at one optical height, never cropped or stretched, shown in its own colours
 * and on the white ground it was drawn for, in both themes. Renders nothing at
 * all while the list is empty.
 */
export function BrandWall() {
  if (brandMarks.length === 0) return null;

  return (
    <Section id="brands" tone="surface" labelledBy="brands-heading" className="scroll-mt-28 overflow-hidden">
      <LeafSprig corner="top-right" />
      <Container>
        <Reveal>
          <SectionHeading
            id="brands-heading"
            eyebrow={brandWall.eyebrow}
            title={brandWall.heading}
            accent={brandWall.accent}
            description={brandWall.body}
            className="max-w-lg"
          />
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.04}
          className="mt-10 grid grid-cols-2 rounded-xl border border-hairline bg-white py-4 shadow-card sm:grid-cols-3 lg:grid-cols-6 lg:py-6"
        >
          {brandMarks.map((mark) => (
            <li
              key={mark.name}
              className={cn(
                "relative grid h-28 place-items-center px-4 sm:h-32",
                // A short rule before every mark that is not first in its row.
                "before:absolute before:left-0 before:hidden before:h-16 before:w-px before:bg-hairline",
                "max-sm:even:before:block sm:max-lg:not-[:nth-child(3n+1)]:before:block lg:not-first:before:block",
              )}
            >
              {/* Unoptimised on purpose: the supplied marks are small files and
                  re-encoding gains nothing. The exact file the client supplied
                  is what reaches the browser, which is also the right handling
                  for somebody else's trademark. */}
              <Image
                src={mark.image.src}
                alt={mark.image.alt}
                width={320}
                height={160}
                unoptimized
                className={cn(
                  "h-auto w-auto object-contain",
                  // The clip hides a hairline frame at the very edge of the blank margin, never the mark.
                  mark.padded ? "max-h-28 max-w-full [clip-path:inset(3%)] xl:max-h-32" : "max-h-14 max-w-[min(100%,150px)] xl:max-h-16",
                )}
              />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
