import Image from "next/image";

import { ProductCard } from "@/components/cards/ProductCard";
import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { sectionCopy } from "@/data/home";
import { machineryBanner, showcaseTiles } from "@/data/showcase";
import { getCategoriesInGroup, getChildren } from "@/lib/catalogue";
import { routes } from "@/lib/routes";
import type { ProductGroupId } from "@/types/content";

/**
 * Every top-level product in a group, two across on a phone, three on a tablet
 * and five on a desktop. Both Home product sections are this grid under a
 * different header. The count badge is for the hand tools, whose artwork leaves
 * its corner clear; the machines fill their plates.
 */
function ProductGrid({ group, showCount = false }: { group: ProductGroupId; showCount?: boolean }) {
  return (
    <Reveal as="ul" stagger={0.04} className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5">
      {getCategoriesInGroup(group).map((category) => {
        const { image, icon: Icon } = showcaseTiles[category.slug];
        const count = category.items?.length ?? getChildren(category.slug).length;
        return (
          <li key={category.slug} className="flex">
            <ProductCard
              href={routes.productCategory(category.slug)}
              title={category.title}
              description={category.description}
              icon={Icon}
              image={image}
              fit="cover"
              sizes="(max-width: 743px) 50vw, (max-width: 1127px) 34vw, 20vw"
              meta={showCount && count > 0 ? `${count} ${count === 1 ? "type" : "types"}` : undefined}
              fallback={<Icon className="m-auto size-16 text-brand" strokeWidth={1.2} />}
            />
          </li>
        );
      })}
    </Reveal>
  );
}

/** Hand tools and garden care: the heading, the link to the range, the grid. */
export function HandToolsShowcase() {
  const { eyebrow, heading, accent, body, cta } = sectionCopy.products;

  return (
    <Section id="products" tone="surface" labelledBy="products-heading" className="scroll-mt-28">
      <Container>
        <Reveal>
          <SectionHeading
            id="products-heading"
            eyebrow={eyebrow}
            title={heading}
            accent={accent}
            description={body}
            action={
              <Button href={cta.href} variant="outline" size="lg">
                {cta.label}
                <ArrowIcon />
              </Button>
            }
          />
        </Reveal>
        <div className="mt-10 lg:mt-12">
          <ProductGrid group="hand" showCount />
        </div>
      </Container>
    </Section>
  );
}

/**
 * Power and garden machinery: three of the machines standing on a strip of
 * lawn beside the heading, then the range on a white panel the lawn runs down
 * to. From 1128px the picture is pinned to the right edge of the page and the
 * header is sized to it; below that it sits under the copy.
 */
export function MachineryShowcase() {
  const { eyebrow, heading, accent, body, cta } = sectionCopy.machinery;

  return (
    <Section
      id="machinery"
      tone="elevated"
      size="none"
      labelledBy="machinery-heading"
      className="scroll-mt-28 overflow-hidden pb-4 pt-14 lg:pb-6 lg:pt-10"
    >
      <div className="relative lg:flex lg:min-h-[max(20rem,23vw)] lg:items-center">
        <Container>
          <Reveal className="lg:max-w-[42%]">
            <SectionHeading id="machinery-heading" eyebrow={eyebrow} title={heading} accent={accent} description={body} />
          </Reveal>
        </Container>
        <Image
          src={machineryBanner.src}
          alt={machineryBanner.alt}
          width={1680}
          height={640}
          sizes="(max-width: 1127px) 100vw, 56vw"
          className="pointer-events-none mt-6 h-auto w-full lg:absolute lg:bottom-0 lg:right-0 lg:mt-0 lg:w-[56vw]"
        />
      </div>

      {/* The panel overhangs the container by its own padding, so the cards
          line up with every other section's. */}
      <div className="mx-auto max-w-[91.5rem] px-2 sm:px-3">
        <div className="rounded-2xl bg-surface px-2 pb-6 pt-6 sm:p-3 sm:pb-8 sm:pt-7 lg:px-5 lg:pb-10">
          <div className="mb-6 flex justify-end">
            <ArrowLink href={cta.href} tone="brand">
              {cta.label}
            </ArrowLink>
          </div>
          <ProductGrid group="machinery" />
        </div>
      </div>
    </Section>
  );
}
