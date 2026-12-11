/** The small timeline of the About story: a line, one dot per year, the reached part filled in. */
export default function StoryTimeline({ years, year }: { years: string[]; year: number }) {
  const last = years.length - 1;
  const fill = last > 0 ? (year / last) * 100 : 0;
  return (
    <ol className="ab2-timeline" aria-hidden="true" style={{ ["--fill" as string]: `${fill}%` }}>
      {years.map((y, i) => (
        <li
          key={y}
          className={`${i === 0 ? "is-first " : i === last ? "is-last " : ""}${i === year ? "is-now" : i < year ? "is-past" : ""}`}
          style={{ left: `${last > 0 ? (i / last) * 100 : 0}%` }}
        >
          <span>{y}</span>
        </li>
      ))}
    </ol>
  );
}
