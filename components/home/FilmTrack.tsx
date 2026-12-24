"use client";

import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { MEDIA } from "@/lib/media";
import type { FilmFrames, ImageAsset } from "@/types/content";

/**
 * The player behind the film heroes.
 *
 * Film mode (744px and up, motion allowed, JavaScript running) pins the stage
 * for `screens` viewports and drives the footage from the scroll position:
 *
 *   scrub  the clip's frames are drawn to a canvas, so the page is the
 *          transport control and the footage runs exactly as fast as the
 *          reader scrolls, forwards or back;
 *   loop   the clip plays live and the scroll only frames it, shrinking it
 *          from full-bleed to a plate while the elements marked `rise` come up.
 *
 * Captions are the server-rendered children. One marked with `data-caption`,
 * `data-from` and `data-to` is switched on while the track's progress sits in
 * that window; everything else is left alone. Everywhere outside film mode the
 * screen is a 16:9 plate with the clip looping on it, or its poster without
 * JavaScript, and the children render as ordinary blocks.
 */
interface FilmTrackProps {
  film: FilmFrames;
  poster: ImageAsset;
  mode: "scrub" | "loop";
  /** Viewports of scroll to pin for. Omit to leave the page flowing and scrub as the screen passes. */
  screens?: number;
  /** Piecewise-linear map from track progress to clip position, both 0 to 1. Identity by default. */
  map?: readonly (readonly [number, number])[];
  /** Plate shape outside film mode, and for an unpinned strip. */
  ratio?: "16/9" | "21/9";
  className?: string;
  children?: ReactNode;
}

const FILM = `(min-width: 744px) and ${MEDIA.motion}`;

export function FilmTrack({ film, poster, mode, screens, map, ratio = "16/9", className, children }: FilmTrackProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const track = root.current;
      if (!track) return;
      const video = track.querySelector("video");
      const media = gsap.matchMedia();

      media.add({ film: FILM, still: `not all and ${FILM}` }, (ctx) => {
        if (!ctx.conditions?.film) {
          // Phones, and anyone who asked for less motion: the clip just loops.
          void video?.play().catch(() => undefined);
          return;
        }

        const stage = track.querySelector<HTMLElement>("[data-film='stage']");
        const screen = track.querySelector<HTMLElement>("[data-film='screen']");
        const canvas = track.querySelector("canvas");
        const captions = Array.from(track.querySelectorAll<HTMLElement>("[data-caption]")).map((el) => ({
          el,
          from: Number(el.dataset.from),
          to: Number(el.dataset.to),
        }));
        if (!stage || !screen) return;

        const draw = mode === "scrub" && canvas ? frameDrawer(canvas, screen, film) : null;
        if (mode === "loop") void video?.play().catch(() => undefined);

        const update = (p: number) => {
          draw?.at(mapProgress(map, p));
          for (const c of captions) c.el.toggleAttribute("data-on", p >= c.from && p < c.to);
        };

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: screens ? track : screen,
            start: screens ? "top top" : "top bottom",
            end: screens ? "bottom bottom" : "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: (self) => {
              draw?.resize();
              update(self.progress);
            },
            onUpdate: (self) => update(self.progress),
          },
        });

        if (mode === "loop") {
          // Full-bleed footage settles into a plate as the strip rises under it.
          const rises = track.querySelectorAll("[data-film='rise']");
          tl.fromTo(
            screen,
            { clipPath: "inset(0px 0px 0px 0px round 0px)" },
            { clipPath: () => plateInset(stage), duration: 0.5, ease: "none" },
            0.3,
          )
            .fromTo(rises, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: "none" }, 0.55)
            .set({}, {}, 1);
        } else {
          tl.set({}, {}, 1);
        }

        update(tl.scrollTrigger?.progress ?? 0);

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
          draw?.dispose();
        };
      });

      return () => media.revert();
    },
    { scope: root, dependencies: [film, mode, screens, map] },
  );

  const style = screens ? ({ "--film-screens": screens } as CSSProperties) : undefined;

  return (
    <div ref={root} className={`film-track ${className ?? ""}`} data-pin={screens ? "" : undefined} style={style}>
      <div data-film="stage" className="film-stage">
        <div data-film="screen" className="film-screen bg-surface-soft" style={{ aspectRatio: ratio }}>
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
          {/* Loops wherever the frames are not being scrubbed. No sound on any clip. */}
          <video
            muted
            loop
            playsInline
            preload="metadata"
            poster={poster.src}
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
          >
            <source src={film.video} type="video/mp4" />
          </video>
          {mode === "scrub" ? (
            <canvas aria-hidden="true" className="absolute inset-0 size-full max-sm:hidden" />
          ) : null}
        </div>
        {children}
      </div>
    </div>
  );
}

function mapProgress(map: FilmTrackProps["map"], p: number): number {
  if (!map || map.length < 2) return p;
  for (let i = 1; i < map.length; i++) {
    const [x0, y0] = map[i - 1];
    const [x1, y1] = map[i];
    if (p <= x1) return x1 === x0 ? y1 : y0 + ((p - x0) / (x1 - x0)) * (y1 - y0);
  }
  return map[map.length - 1][1];
}

/** Where the loop hero's plate sits: the stage's content box, 16:9, centred. */
function plateInset(stage: HTMLElement): string {
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  const pw = Math.min(w - 96, 1400);
  const ph = Math.min(pw * 0.5625, h * 0.62);
  const x = (w - Math.min(pw, ph / 0.5625)) / 2;
  const y = (h - ph) / 2 - h * 0.12;
  return `inset(${Math.max(y, 72)}px ${x}px ${Math.max(h - y - ph, 72)}px ${x}px round 8px)`;
}

/**
 * Loads the frames and draws the nearest one that has arrived, cover-fitted.
 * Every sixth frame comes first so the scrub is usable within a second; the
 * rest fill in behind it.
 */
function frameDrawer(canvas: HTMLCanvasElement, screen: HTMLElement, film: FilmFrames) {
  const ctx = canvas.getContext("2d");
  const frames: (HTMLImageElement | null)[] = Array.from({ length: film.count }, () => null);
  let current = 0;
  let disposed = false;

  const src = (i: number) => `${film.dir}/${String(i + 1).padStart(3, "0")}.webp`;

  const load = (i: number) =>
    new Promise<void>((resolve) => {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (!disposed) {
          frames[i] = img;
          if (i === current) paint();
        }
        resolve();
      };
      img.onerror = () => resolve();
      img.src = src(i);
    });

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(screen.clientWidth * dpr);
    canvas.height = Math.round(screen.clientHeight * dpr);
    paint();
  };

  const paint = () => {
    if (!ctx) return;
    let img = frames[current];
    for (let i = current; !img && i >= 0; i--) img = frames[i];
    if (!img) return;
    const { width: cw, height: ch } = canvas;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
  };

  const at = (position: number) => {
    const next = Math.round(gsap.utils.clamp(0, 1, position) * (film.count - 1));
    if (next === current && frames[current]) return;
    current = next;
    paint();
  };

  (async () => {
    for (let i = 0; i < film.count; i += 6) await load(i);
    await Promise.all(frames.map((f, i) => (f ? Promise.resolve() : load(i))));
    ScrollTrigger.refresh();
  })();

  resize();
  return { at, resize, dispose: () => { disposed = true; } };
}
