"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import styles from "@/components/preloader/Preloader.module.css";
import { BRAND_LOGO } from "@/config/brand";

import type { AnimationItem } from "lottie-web";

/**
 * The preloader: a seed breaks the soil and grows into a seedling over the
 * JIVA lockup, on the page canvas, while the first document loads.
 *
 * The animation is "Growing" by Luca Rondine, from the LottieFiles garden
 * collection (lottiefiles.com/free-animation/growing-tRwzAJ9L2y), used under
 * the Lottie Simple License and shipped unmodified in `growing.json`. It is
 * played by the light build of lottie-web (SVG renderer only), loaded on
 * demand together with the JSON so neither is in the shared bundle.
 *
 * It is armed before first paint by the script in `app/layout.tsx`, on every
 * document load: every browser reload plays it, and only a reload does, since
 * client-side navigation never re-runs that script. Nothing is stored to
 * suppress it. It is skipped when JavaScript is off, when motion is reduced
 * and when the browser asks for reduced data. The page renders underneath it,
 * so nothing is actually waiting on the animation.
 *
 * It leaves once the seedling has grown fully, once, and the document has
 * finished loading (`window` `load`), whichever is later: the client asked for
 * the whole animation to be seen on every load, so a cached page waits for it
 * too. `MAX_MS` is the fail-safe, so a slow or failed asset cannot trap anyone
 * behind it.
 */

const MAX_MS = 8000;
/** The fade out, matching the transition in the stylesheet. */
const FADE_MS = 460;
/**
 * The seedling is fully grown by frame 270 of 450; what follows is a sway. At
 * this speed the growth takes about 4.3 s.
 */
const LAST_FRAME = 270;
const SPEED = 2.5;
/** The part of the authored 1000 by 1000 stage the seedling actually occupies. */
const VIEW_BOX = "250 170 500 640";

export function Preloader() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const container = stage.current;
    if (root.dataset.preloader !== "active" || !container) return;

    // Scrolling is locked only while the overlay is on screen, and the same
    // cleanup releases it however the effect ends.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers: number[] = [];
    let animation: AnimationItem | undefined;
    let cancelled = false;
    let finished = false;
    let loaded = document.readyState === "complete";
    let grown = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      document.body.style.overflow = previousOverflow;
      root.dataset.preloader = "done";
      timers.push(window.setTimeout(() => root.removeAttribute("data-preloader"), FADE_MS));
    };
    const finishWhenReady = () => {
      if (loaded && grown) finish();
    };

    Promise.all([
      import("lottie-web/build/player/lottie_light"),
      import("@/components/preloader/growing.json"),
    ])
      .then(([player, data]) => {
        if (cancelled) return;
        animation = player.default.loadAnimation({
          container,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData: data.default,
          rendererSettings: { viewBoxSize: VIEW_BOX },
        });
        animation.setSpeed(SPEED);
        animation.addEventListener("complete", () => {
          grown = true;
          finishWhenReady();
        });
        animation.playSegments([0, LAST_FRAME], true);
      })
      // A failed chunk only means the overlay shows the logo until it leaves.
      .catch(() => undefined);

    const onLoad = () => {
      loaded = true;
      finishWhenReady();
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });
    timers.push(window.setTimeout(finish, MAX_MS));

    return () => {
      cancelled = true;
      animation?.destroy();
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("load", onLoad);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <div className={styles.overlay} aria-hidden="true">
      <div className={styles.figure}>
        <div ref={stage} className={styles.stage} />
        <span className={styles.plate}>
          <Image src={BRAND_LOGO.src} alt="" width={BRAND_LOGO.width} height={BRAND_LOGO.height} quality={90} />
        </span>
      </div>
    </div>
  );
}
