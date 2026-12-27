"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll reveal. Content is visible by default and only hidden after mount, so
 * a failed script or a text browser still shows everything. Transform and
 * opacity only. Off for prefers-reduced-motion.
 *
 * A scroll check rather than IntersectionObserver, so a fast scroll or a jump
 * to an anchor can never leave a section invisible.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setArmed(true);

    let frame = 0;
    let done = false;
    const check = () => {
      frame = 0;
      if (done) return;
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.setAttribute("data-shown", "true");
        done = true;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={armed ? "reveal" : undefined}
      style={armed && delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      <div className={className}>{children}</div>
    </div>
  );
}
