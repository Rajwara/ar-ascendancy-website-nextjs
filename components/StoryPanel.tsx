"use client";

import StoryTimeline from "@/components/StoryTimeline";
import { useStoryStage } from "@/components/useStoryStage";

/** The picture that stays beside the story on desktop (About page).
    It changes with the part of the story being read, and the small timeline under it moves on with the years. */
export default function StoryPanel({
  photos,
  years,
  children,
}: {
  photos: { src: string; alt: string }[];
  years: string[];
  /** the line under the picture */
  children?: React.ReactNode;
}) {
  const { photo, year } = useStoryStage();

  return (
    <div className="ab2-stack">
      <div className="mat is-visible">
        <div className="frame ratio">
          {photos.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={p.src}
              alt={i === photo ? p.alt : ""}
              aria-hidden={i !== photo}
              className={i === photo ? "is-on" : undefined}
              loading="eager" // all four are ready, so the change is immediate
            />
          ))}
        </div>
      </div>
      <StoryTimeline years={years} year={year} />
      {children}
    </div>
  );
}
