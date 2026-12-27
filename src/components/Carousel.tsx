"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui";

/**
 * Snap-scrolling carousel with real buttons. Native scrolling keeps it
 * keyboard and screen-reader friendly; the buttons are a convenience.
 */
export function Carousel({
  items,
  label,
  prevLabel,
  nextLabel,
  itemClass,
}: {
  items: ReactNode[];
  label: string;
  prevLabel: string;
  nextLabel: string;
  itemClass: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const pos = Math.abs(track.scrollLeft);
    setEdges({ start: pos < 8, end: pos > max - 8 });
  }, []);

  useEffect(() => {
    measure();
    const track = trackRef.current;
    if (!track) return;
    track.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      track.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const scroll = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const rtl = getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: track.clientWidth * 0.85 * direction * (rtl ? -1 : 1), behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scroll(-1)}
          disabled={edges.start}
          aria-label={prevLabel}
          className="grid h-11 w-11 place-items-center rounded-full border border-sand-200 bg-white text-ink transition-colors hover:border-sand-300 disabled:opacity-35"
        >
          <Icon name="arrow" className="h-5 w-5 rotate-180 rtl:rotate-0" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          disabled={edges.end}
          aria-label={nextLabel}
          className="grid h-11 w-11 place-items-center rounded-full border border-sand-200 bg-white text-ink transition-colors hover:border-sand-300 disabled:opacity-35"
        >
          <Icon name="arrow" className="h-5 w-5 rtl:rotate-180" />
        </button>
      </div>

      <div
        ref={trackRef}
        role="group"
        aria-roledescription="carousel"
        aria-label={label}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <div key={index} className={`shrink-0 snap-start ${itemClass}`}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
