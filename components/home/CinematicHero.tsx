import { HeroVideo } from "@/components/home/HeroVideo";
import { Accent } from "@/components/ui/Accent";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { heroContent, heroFilm } from "@/data/home";

/**
 * The brand film is the opening. It runs full-bleed behind the headline, which
 * sits in the lower left with one phrase in the brand green, and the three
 * Kamlesh mower types are indexed beside it. One bottom-weighted scrim keeps
 * the type legible and the sky open. Nothing moves that the reader has not
 * asked to move, apart from the film, and phones get its poster.
 */
export function CinematicHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative isolate min-h-svh bg-band-ink text-on-band">
      <HeroVideo src={heroFilm.src} poster={heroFilm.poster} className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/25 to-black/10" />

      <Container className="flex min-h-svh flex-col justify-end pb-12 pt-40 sm:pb-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="max-w-3xl">
            <Eyebrow tone="on-band">{heroContent.eyebrow}</Eyebrow>
            <h1 id="hero-heading" className="mt-6 text-display-2xl text-white">
              {heroContent.headingLines.map((line) => (
                <span key={line} className="block">
                  <Accent text={line} accent={heroContent.accent} tone="on-band" />
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-white/85">{heroContent.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={heroContent.ctas.primary.href} size="lg">
                {heroContent.ctas.primary.label}
              </Button>
              <Button href={heroContent.ctas.secondary.href} variant="on-band" size="lg">
                {heroContent.ctas.secondary.label}
              </Button>
            </div>
          </div>

          <ol
            aria-label="Lawn mowers by type"
            className="flex flex-wrap gap-x-8 gap-y-2 border-t border-white/20 pt-5 text-white/70 lg:flex-col lg:gap-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0"
          >
            {heroContent.index.map((label, i) => (
              <li key={label} className="flex items-baseline gap-3">
                <span className="font-heading text-caption font-bold tabular-nums text-on-band-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-body-sm">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
