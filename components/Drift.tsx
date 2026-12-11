"use client";

import { useEffect } from "react";

/**
 * Adds a few pixels of vertical drift to .drift elements relative to their
 * position in the viewport. Deliberately tiny (±14px) – depth without parallax theatre.
 */
export default function Drift() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(document.querySelectorAll<HTMLElement>(".drift"));
    if (!els.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue; // off screen: leave it alone
        // measure where the element sits without its own drift, so the value never feeds back into itself
        const own = parseFloat(el.style.getPropertyValue("--drift")) || 0;
        const center = r.top - own + r.height / 2;
        const t = Math.max(-0.6, Math.min(0.6, (center - vh / 2) / vh)); // -0.5 … 0.5 across the viewport
        const next = Math.round(-t * 20);
        if (next !== own) el.style.setProperty("--drift", `${next}px`);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return null;
}
