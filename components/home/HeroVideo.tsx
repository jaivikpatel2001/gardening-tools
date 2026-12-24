"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

import { MEDIA } from "@/lib/media";
import type { ImageAsset } from "@/types/content";

/**
 * The brand film behind a hero. Server HTML carries only the poster, so the
 * largest contentful paint is a still image; the clip is attached and played
 * from an effect, and only on a screen 744px and up that has not asked for
 * reduced motion or reduced data. Phones get the poster, which is the same
 * frame, and nothing downloads that will not be shown. Muted, looped, no
 * controls, no sound in the file.
 */
export function HeroVideo({ src, poster, className }: { src: string; poster: ImageAsset; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const wide = window.matchMedia(`(min-width: 744px) and ${MEDIA.motion}`);
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wide.matches || saveData) return;
    video.src = src;
    void video.play().catch(() => undefined);
    return () => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [src]);

  return (
    <div className={className}>
      <Image src={poster.src} alt={poster.alt} fill preload sizes="100vw" className="object-cover" />
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 size-full object-cover"
      />
    </div>
  );
}
