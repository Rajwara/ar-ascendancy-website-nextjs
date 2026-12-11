"use client";

import { useEffect } from "react";

/** Writes the current height of the sticky header to --header-h on the page,
    so a bar can stay exactly under it (used by the photo options page). */
export default function HeaderHeightVar() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const set = () =>
      document.documentElement.style.setProperty("--header-h", `${Math.floor(header.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);
  return null;
}
