import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { brandMarks, brandWall } from "@/data/clients";

/**
 * The manufacturer brands the business stocks, on Home and on the Clients page.
 *
 * Third-party trademarks, so each mark is placed rather than treated: contained
 * inside its cell at one height, never cropped or stretched, shown in its own
 * colours and on the white ground it was drawn for, in both themes. Renders
 * nothing at all while the list is empty.
 */
export function BrandWall({ tone = "surface" }: { tone?: "surface" | "elevated" | "ink" }) {
  if (brandMarks.length === 0) return null;

  return (
    <Section id="brands" tone={tone} labelledBy="brands-heading" className="scroll-mt-28">
      <Container>
        <Reveal className="max-w-2xl">
          <SectionHeading
            id="brands-heading"
            eyebrow={brandWall.eyebrow}
            title={brandWall.heading}
            accent={brandWall.accent}
            description={brandWall.body}
            tone={tone === "ink" ? "on-band" : "default"}
          />
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.04}
          className={tone === "ink" ? "mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-3 lg:grid-cols-6" : "mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline sm:grid-cols-3 lg:grid-cols-6"}
        >
          {brandMarks.map((mark) => (
            <li key={mark.name} className="grid h-28 place-items-center bg-white px-6 sm:h-32">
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
                className="h-auto max-h-14 w-auto max-w-[150px] object-contain"
              />
            </li>
          ))}
        </Reveal>
      </Container>
    </Section>
  );
}
