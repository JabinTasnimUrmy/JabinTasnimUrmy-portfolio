"use client";

import { useEffect } from "react";

/** Reveals `.reveal` elements with a spring-like animation when they scroll into view. */
export default function Effects() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-visible");
          observer.unobserve(el);
          // Once the reveal has finished, switch to snappy hover transitions.
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--delay")) || 0;
          window.setTimeout(() => el.classList.add("is-settled"), 950 + delay);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    const observeAll = () => document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => observer.observe(el));
    observeAll();
    // Projects re-render when filtered, so watch for new .reveal nodes.
    const mutations = new MutationObserver(observeAll);
    mutations.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
