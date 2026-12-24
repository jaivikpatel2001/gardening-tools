"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { MEDIA } from "@/lib/media";
import type { CataloguePage } from "@/types/content";

interface Closing {
  eyebrow: string;
  heading: string;
  body: string;
  cta: { label: string; href: string };
}

interface Cover {
  title: string;
  /** Lines under the title on the front cover and on the back cover. */
  front: readonly string[];
  back: readonly string[];
}

interface CatalogueBookProps {
  pages: readonly CataloguePage[];
  closing: Closing;
  cover: Cover;
  logo: { src: string; width: number; height: number; alt: string };
  tagline: string;
  className?: string;
}

/**
 * Runs `callback` a beat after the preloader has left (it removes
 * `data-preloader` from the root when it hands over), or straight after that
 * beat when there is no preloader. Returns a function that cancels it.
 */
function afterPreloader(callback: () => void): () => void {
  const root = document.documentElement;
  let timer = 0;
  const arm = () => {
    timer = window.setTimeout(callback, 1100);
  };
  const observer = new MutationObserver(() => {
    if (root.hasAttribute("data-preloader")) return;
    observer.disconnect();
    arm();
  });
  if (root.hasAttribute("data-preloader")) observer.observe(root, { attributes: true, attributeFilter: ["data-preloader"] });
  else arm();
  return () => {
    observer.disconnect();
    window.clearTimeout(timer);
  };
}

/** Page proportions, 3:4, at a nominal size; `stretch` scales them to the column. */
const PAGE = { width: 420, height: 560, minWidth: 330, maxWidth: 560 };

/**
 * The range as a bound catalogue, turned a leaf at a time by `page-flip`
 * (StPageFlip), which the client asked for by name. It arrives closed, on a
 * hard front cover, opens itself to the first spread a moment later where
 * motion is allowed, and closes again on a hard back cover at the end. Every
 * product is a spread: the photograph on the left page, what matters on the
 * right, and the last spread asks for an enquiry. From 744px the two pages
 * sit side by side; narrower than that the library runs in portrait and shows
 * one page at a time, which is why the stage's aspect ratio switches there.
 *
 * The pages are rendered by React into a hidden source and handed to the
 * library in an effect, which moves them into its own stage. The cleanup moves
 * them back before destroying it, so React never finds its nodes gone and the
 * effect survives a Strict Mode re-run. Drag a corner, click a page, swipe,
 * use the arrows or the arrow keys. Reduced motion turns pages instantly.
 */
export function CatalogueBook({ pages, closing, cover, logo, tagline, className }: CatalogueBookProps) {
  const count = pages.length;
  /** The library's page index: 0 is the cover, products start at 1. */
  const [current, setCurrent] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const book = useRef<import("page-flip").PageFlip | null>(null);
  const reduced = useMediaQuery(MEDIA.reduced);
  const id = useId();

  useEffect(() => {
    const host = stage.current;
    const src = source.current;
    if (!host || !src) return;
    const items = Array.from(src.children) as HTMLElement[];
    const mount = document.createElement("div");
    mount.className = "absolute inset-0";
    host.appendChild(mount);
    let flip: import("page-flip").PageFlip | null = null;
    let cancelled = false;

    void import("page-flip").then(({ PageFlip }) => {
      if (cancelled) return;
      flip = new PageFlip(mount, {
        ...PAGE,
        size: "stretch",
        minHeight: PAGE.minWidth * (PAGE.height / PAGE.width),
        maxHeight: PAGE.maxWidth * (PAGE.height / PAGE.width),
        flippingTime: reduced ? 1 : 850,
        maxShadowOpacity: 0.4,
        showCover: true,
        usePortrait: true,
        mobileScrollSupport: true,
        swipeDistance: 24,
      });
      flip.loadFromHTML(items);
      flip.on("flip", (event) => setCurrent(event.data));
      book.current = flip;
      // The arrival: once the preloader has handed over, the closed book
      // opens itself to the first spread.
      if (!reduced) stopOpening = afterPreloader(() => flip?.flipNext());
    });
    let stopOpening: () => void = () => undefined;

    return () => {
      cancelled = true;
      stopOpening();
      book.current = null;
      for (const item of items) src.appendChild(item);
      flip?.destroy();
      mount.remove();
    };
  }, [reduced]);

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") book.current?.flipNext();
    else if (event.key === "ArrowLeft") book.current?.flipPrev();
    else return;
    event.preventDefault();
  };

  const product = pages[Math.floor((current - 1) / 2)];
  const status =
    current === 0 ? cover.title : product ? `Page ${Math.floor((current - 1) / 2) + 1} of ${count}: ${product.title}` : closing.heading;

  return (
    <div className={cn("flex flex-col gap-5", className)} onKeyDown={onKeyDown}>
      <div
        ref={stage}
        role="group"
        aria-roledescription="catalogue"
        aria-label="Product catalogue"
        aria-describedby={`${id}-status`}
        tabIndex={0}
        className="book-stage relative aspect-[3/4] w-full outline-offset-8 sm:aspect-[3/2]"
      />
      <div ref={source} hidden>
        <div className="page page-cover" data-density="hard">
          <span aria-hidden="true" className="page-cover-frame" />
          <div className="relative flex h-full flex-col justify-between p-8 sm:p-10 lg:p-12">
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-8 w-auto self-start" />
            <div>
              <p className="font-heading text-display-sm font-bold text-band-ink">{cover.title}</p>
              {cover.front.map((line) => (
                <p key={line} className="mt-2 text-caption text-band-ink/60">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </div>
        {pages.map((page, index) => (
          <PageFragment key={page.slug} page={page} index={index} count={count} />
        ))}
        <div className="page">
          <End closing={closing} />
        </div>
        <div className="page">
          <p className="absolute inset-x-0 bottom-6 text-center text-caption text-band-ink/50">{tagline}</p>
        </div>
        <div className="page page-cover" data-density="hard">
          <span aria-hidden="true" className="page-cover-frame" />
          <div className="relative flex h-full flex-col justify-end p-8 sm:p-10 lg:p-12">
            {cover.back.map((line) => (
              <p key={line} className="mt-1 text-caption text-band-ink/60">
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <p id={`${id}-status`} aria-live="polite" className="text-caption tabular-nums text-muted">
          {status}
        </p>
        <div className="flex gap-2">
          <PageButton label="Previous page" onClick={() => book.current?.flipPrev()}>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.75]">
              <path d="M12.5 4 6.5 10l6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </PageButton>
          <PageButton label="Next page" onClick={() => book.current?.flipNext()}>
            <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current stroke-[1.75]">
              <path d="m7.5 4 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </PageButton>
        </div>
      </div>
    </div>
  );
}

/** One product: its photograph page and its details page, in that order. */
function PageFragment({ page, index, count }: { page: CataloguePage; index: number; count: number }) {
  const eager = index < 3;
  return (
    <>
      <div className="page">
        <figure className="flex h-full flex-col">
          <div className="relative min-h-0 flex-1">
            <Image
              src={page.image.src}
              alt={page.image.alt}
              fill
              sizes="(max-width: 743px) 100vw, (max-width: 1127px) 45vw, 30vw"
              loading={eager ? "eager" : "lazy"}
              draggable={false}
              className="object-contain p-8 sm:p-10"
            />
          </div>
          <figcaption className="flex items-baseline justify-between px-6 pb-5 text-caption text-band-ink/55 sm:px-8">
            <span className="font-heading font-bold tabular-nums">{String(index + 1).padStart(2, "0")}</span>
            <span>{page.title}</span>
          </figcaption>
        </figure>
      </div>
      <div className="page">
        <div className="flex h-full flex-col px-6 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10">
          <p className="flex items-baseline justify-between text-caption text-band-ink/55">
            <span className="uppercase tracking-[0.1em]">{page.group}</span>
            <span className="font-heading font-bold tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </span>
          </p>
          <h3 className="mt-4 font-heading text-title-lg font-bold text-band-ink sm:mt-6 lg:text-display-sm">{page.title}</h3>
          <p className="mt-3 text-body-sm text-band-ink/75">{page.description}</p>
          <ul className="mt-5 flex flex-col gap-2 border-t border-band-ink/10 pt-5">
            {page.features.map((feature) => (
              <li key={feature} className="flex gap-3 text-body-sm text-band-ink/75">
                <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-brand" />
                {feature}
              </li>
            ))}
          </ul>
          <Link
            href={page.href}
            draggable={false}
            className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-body-sm font-semibold text-band-ink underline-offset-4 hover:text-brand hover:underline"
          >
            View {page.title}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}

function PageButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-sm border border-hairline-strong text-ink transition-colors hover:border-ink"
    >
      {children}
    </button>
  );
}

function End({ closing }: { closing: Closing }) {
  return (
    <div className="flex h-full flex-col justify-center px-8 py-8 text-center lg:px-12">
      <p className="text-eyebrow uppercase text-band-ink/55">{closing.eyebrow}</p>
      <h3 className="mt-4 font-heading text-title-lg font-bold text-band-ink lg:text-display-sm">{closing.heading}</h3>
      <p className="mt-3 text-body-sm text-band-ink/75">{closing.body}</p>
      <Button href={closing.cta.href} className="mx-auto mt-6" draggable={false}>
        {closing.cta.label}
      </Button>
    </div>
  );
}
