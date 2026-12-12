"use client";

import { useEffect, useRef } from "react";

/**
 * Soft pastel light behind the page. Each blob drifts on its own CSS animation, and on top of that:
 *  - scrolling moves the blobs at different speeds (parallax) and slowly shifts their hue,
 *    so each section of the page has a slightly different colour mood
 *  - the pointer gently pulls the blobs towards it
 * Updates are batched into one requestAnimationFrame per frame; nothing runs for reduced motion.
 */
export default function BackgroundBlobs() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let raf = 0;

    const apply = () => {
      current.x += (target.x - current.x) * 0.06;
      current.y += (target.y - current.y) * 0.06;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      el.style.setProperty("--scroll", String(window.scrollY));
      el.style.setProperty("--progress", (window.scrollY / max).toFixed(4));
      el.style.setProperty("--mx", current.x.toFixed(4));
      el.style.setProperty("--my", current.y.toFixed(4));
      const settling = Math.abs(target.x - current.x) > 0.001 || Math.abs(target.y - current.y) > 0.001;
      raf = settling ? requestAnimationFrame(apply) : 0;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onPointer = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
      schedule();
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <div className="bg-blobs" aria-hidden="true" ref={ref}>
      <span className="blob-layer l1">
        <span className="blob b1" />
      </span>
      <span className="blob-layer l2">
        <span className="blob b2" />
      </span>
      <span className="blob-layer l3">
        <span className="blob b3" />
      </span>
      <span className="blob-layer l4">
        <span className="blob b4" />
      </span>
    </div>
  );
}
