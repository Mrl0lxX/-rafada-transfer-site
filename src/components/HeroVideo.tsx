"use client";

import { useEffect, useRef, useState } from "react";

type Connection = { saveData?: boolean; effectiveType?: string };

/**
 * Background video for the hero.
 *
 * - The poster paints immediately; the video files load only after mount.
 * - Skipped entirely for prefers-reduced-motion, Save-Data or a 2g/3g link,
 *   so a slow phone still gets an instant, still hero.
 * - Transform-only parallax, switched off with reduced motion.
 */
export function HeroVideo({ className = "" }: { className?: string }) {
  const [load, setLoad] = useState(false);
  const [visible, setVisible] = useState(false);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const slow =
      connection?.saveData === true || ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
    if (!reduced.matches && !slow) setLoad(true);

    let frame = 0;
    const onScroll = () => {
      if (reduced.matches || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const offset = Math.min(window.scrollY, 700) * 0.12;
        if (layerRef.current) layerRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      className={`absolute inset-0 bg-brand-950 bg-cover bg-center will-change-transform ${className}`}
      style={{ backgroundImage: "url(/media/poster.jpg)" }}
      aria-hidden="true"
    >
      <video
        onPlaying={() => setVisible(true)}
        className={`h-full w-full object-cover transition-opacity duration-700 ${visible ? "opacity-70" : "opacity-0"}`}
        muted
        loop
        playsInline
        autoPlay
        preload="none"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
      >
        {load ? (
          <>
            <source src="/media/hero.webm" type="video/webm" />
            <source src="/media/hero.mp4" type="video/mp4" />
          </>
        ) : null}
      </video>
    </div>
  );
}
