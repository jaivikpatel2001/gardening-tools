import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_LOGO } from "@/config/brand";
import { site } from "@/config/site";
import { brandMarks, brandOrbit } from "@/data/clients";
import { routes } from "@/lib/routes";

/**
 * The brand showcase: the JIVA lockup at the centre, the makers the business
 * stocks in slow orbit around it, joined to the centre by hairline spokes.
 *
 * Pure CSS motion (see `.orbit` in globals.css), paused while any mark is
 * hovered or focused, absent under reduced motion. Every mark is a link to the
 * Clients page with the maker's name and note in its label, so keyboards and
 * screen readers get the hover caption too. The marks are the client's own
 * files, served untouched and upright on white, exactly as on the brand wall.
 * The copy sits to the left and the orbit to the right from 1128px; on phones
 * the names are also listed in plain text under the copy, where there is no
 * hover.
 */
export function BrandOrbit({ tone = "canvas" }: { tone?: "canvas" | "surface" | "elevated" }) {
  if (brandMarks.length === 0) return null;
  const step = 360 / brandMarks.length;

  return (
    <Section id="brands" tone={tone} labelledBy="brands-heading" className="overflow-hidden">
      <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <SectionHeading id="brands-heading" eyebrow={brandOrbit.eyebrow} title={brandOrbit.heading} description={brandOrbit.body} />
          <p className="mt-8 text-caption text-muted max-sm:hidden">{brandOrbit.hint}</p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:hidden">
            {brandMarks.map((mark) => (
              <li key={mark.name} className="border-t border-hairline pt-3">
                <p className="text-body-sm font-semibold text-ink">{mark.name}</p>
                <p className="text-caption text-muted">{mark.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="orbit relative mx-auto flex h-[calc(var(--r)*2+9rem)] w-full items-center justify-center">
          {/* The outer ring is still; the inner one turns with the marks. */}
          <div aria-hidden="true" className="absolute size-[calc(var(--r)*2+6rem)] rounded-full border border-dashed border-hairline" />

          <ul className="orbit-ring absolute size-[calc(var(--r)*2)] rounded-full border border-hairline-strong">
            {brandMarks.map((mark, i) => (
              <li
                key={mark.name}
                className="absolute left-1/2 top-1/2 h-16 w-24 sm:h-20 sm:w-32 lg:h-24 lg:w-40"
                style={{ transform: `translate(-50%, -50%) rotate(${i * step}deg) translate(var(--r)) rotate(${-i * step}deg)` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-px w-[var(--r)] origin-left bg-hairline-strong"
                  style={{ transform: `rotate(${180 + i * step}deg)` }}
                />
                <div className="orbit-mark relative h-full w-full">
                  <Link
                    href={routes.clients}
                    aria-label={`${mark.name}: ${mark.note}`}
                    className="group peer relative grid h-full w-full place-items-center rounded-md outline-offset-4"
                  >
                    <Image
                      src={mark.image.src}
                      alt=""
                      width={320}
                      height={160}
                      unoptimized
                      className="h-auto max-h-14 w-auto max-w-full object-contain transition-[scale] duration-300 ease-[var(--ease-organic)] group-hover:scale-105 motion-reduce:transition-none lg:max-h-16"
                    />
                  </Link>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-full z-10 mt-3 w-max max-w-[14rem] -translate-x-1/2 rounded-md bg-ink px-3 py-2 text-center text-caption text-canvas opacity-0 shadow-float transition-opacity duration-200 peer-hover:opacity-100 peer-focus-visible:opacity-100"
                  >
                    <span className="block font-semibold">{mark.name}</span>
                    <span className="block text-canvas/75">{mark.note}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <div className="relative grid size-36 place-items-center rounded-xl sm:size-44 lg:size-52 dark:bg-white dark:p-5">
            <Image src={BRAND_LOGO.src} alt={`${site.name}, ${site.tagline}`} width={BRAND_LOGO.width} height={BRAND_LOGO.height} className="h-auto w-full" />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
