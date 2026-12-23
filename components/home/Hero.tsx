import { ArrowIcon } from "@/components/ui/ArrowIcon";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImagePlate } from "@/components/ui/ImagePlate";
import { heroContent } from "@/data/home";

/**
 * The opening section: a headline, a short introduction, two actions and one
 * real photograph of a machine the business sells. No entrance choreography,
 * no floating cards, no decorative plates; the photograph and the type do the
 * work. On mobile the order is text, actions, then image.
 */
export function Hero() {
  const { eyebrow, heading, body, primaryCta, secondaryCta, facts, image } = heroContent;

  return (
    <section aria-labelledby="hero-heading" className="border-b border-hairline bg-canvas">
      <Container className="grid items-center gap-10 pb-14 pt-28 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:gap-16 lg:pb-20 lg:pt-36">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>

          <h1 id="hero-heading" className="mt-5 text-display-lg text-ink">
            {heading}
          </h1>

          <p className="mt-6 max-w-[32rem] text-body-lg text-body">{body}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={primaryCta.href} size="lg">
              {primaryCta.label}
              <ArrowIcon />
            </Button>
            <Button href={secondaryCta.href} variant="secondary" size="lg">
              {secondaryCta.label}
            </Button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-hairline pt-6">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-caption text-muted">{fact.label}</dt>
                <dd className="mt-1 font-body text-body-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <ImagePlate
          image={image}
          ratio="4/3"
          radius="lg"
          sizes="(max-width: 1127px) 100vw, 56vw"
          quality={82}
          preload
          zoomOnHover={false}
        />
      </Container>
    </section>
  );
}
