"use client";

import { useEffect, useRef, useState } from "react";
import { github } from "@/lib/content";

type Day = { date: string; count: number; level: number };
type Data = { total: { lastYear: number }; contributions: Day[] };

const api = `https://github-contributions-api.jogruber.de/v4/${github}?y=last`;
const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
const format = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
const plural = (n: number) => `${n.toLocaleString("en-US")} contribution${n === 1 ? "" : "s"}`;

/** The last year of GitHub contributions, one column per week. */
export function Contributions() {
  const [data, setData] = useState<Data | null>();
  const [picked, setPicked] = useState<Day>();
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch(api)
      .then((res) => (res.ok ? (res.json() as Promise<Data>) : Promise.reject(res.status)))
      .then(setData)
      .catch(() => setData(null));
  }, []);

  // on narrow screens, start at the newest weeks
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, [data]);

  const profile = <a href={`https://github.com/${github}`}>github.com/{github}</a>;

  if (data === null) return <p>The graph couldn&apos;t load. See {profile}.</p>;
  if (!data) return <p className="graph-loading">Loading…</p>;

  const days = data.contributions;
  const blanks = days.length ? weekday(days[0].date) : 0;

  // label a week when a new month starts in it
  const months: { column: number; name: string }[] = [];
  days.forEach((day, i) => {
    if (day.date.endsWith("-01")) {
      months.push({ column: Math.floor((i + blanks) / 7) + 1, name: format(day.date, { month: "short" }) });
    }
  });

  return (
    <figure className="graph">
      <div ref={scroller} className="graph-scroll">
        <div className="graph-months" aria-hidden="true">
          {months.map((m) => (
            <span key={m.column} style={{ gridColumnStart: m.column }}>
              {m.name}
            </span>
          ))}
        </div>
        <div className="graph-days" role="img" aria-label={`${plural(data.total.lastYear)} in the last year`}>
          {Array.from({ length: blanks }, (_, i) => (
            <i key={i} />
          ))}
          {days.map((day) => (
            <i
              key={day.date}
              data-level={day.level}
              onPointerEnter={() => setPicked(day)}
              onPointerLeave={() => setPicked(undefined)}
            />
          ))}
        </div>
      </div>
      <figcaption>
        {picked
          ? `${plural(picked.count)} on ${format(picked.date, { month: "long", day: "numeric", year: "numeric" })}`
          : `${plural(data.total.lastYear)} in the last year`}
        {" · "}
        {profile}
      </figcaption>
    </figure>
  );
}
