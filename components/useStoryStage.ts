"use client";

import { useEffect, useState } from "react";

/** Which part of the About story is being read.
    Each part of the text carries data-scene, data-photo and data-year; a part counts as reached
    once its top is well inside the screen. */
export function useStoryStage() {
  const [stage, setStage] = useState({ photo: 0, year: 0 });

  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    if (!scenes.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.6;
      let cur = scenes[0];
      for (const s of scenes) if (s.getBoundingClientRect().top <= line) cur = s;
      const photo = Number(cur.dataset.photo ?? 0);
      const year = Number(cur.dataset.year ?? 0);
      setStage((old) => (old.photo === photo && old.year === year ? old : { photo, year }));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return stage;
}
