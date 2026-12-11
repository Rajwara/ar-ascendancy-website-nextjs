"use client";

import { useEffect, useRef } from "react";
import StoryTimeline from "@/components/StoryTimeline";
import { useStoryStage } from "@/components/useStoryStage";

/** Phones and tablets: the timeline of the About story stays under the header while reading
    and moves on with the years, as the timeline under the picture does on desktop. */
export default function StoryBar({ years }: { years: string[] }) {
  const { year } = useStoryStage();
  const ref = useRef<HTMLDivElement>(null);

  // it sits exactly under the header, whatever height the header has on this screen
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header || !ref.current) return;
    const set = () => ref.current?.style.setProperty("--bar-top", `${Math.floor(header.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className="ab2-bar">
      <StoryTimeline years={years} year={year} />
    </div>
  );
}
