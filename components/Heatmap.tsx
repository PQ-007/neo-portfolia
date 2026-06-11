"use client";

import { useEffect, useState } from "react";

type Cell = { level: number; title: string };
type MonthLabel = { week: number; label: string };

const WEEKS = 52;
const CELL_W = 15; // matches the prototype's month-label spacing

export default function Heatmap() {
  const [weeks, setWeeks] = useState<Cell[][]>([]);
  const [months, setMonths] = useState<MonthLabel[]>([]);

  useEffect(() => {
    // Computed on the client only (depends on "today") to avoid hydration drift.
    const seededRand = (seed: number) => {
      const x = Math.sin(seed + 1) * 10000;
      return x - Math.floor(x);
    };
    const today = new Date();
    const d = new Date(today);
    d.setDate(d.getDate() - WEEKS * 7);
    while (d.getDay() !== 0) d.setDate(d.getDate() - 1);

    const wk: Cell[][] = [];
    const ml: MonthLabel[] = [];
    for (let w = 0; w < WEEKS; w++) {
      const week: Cell[] = [];
      for (let day = 0; day < 7; day++) {
        const seed = d.getFullYear() * 1000 + d.getMonth() * 31 + d.getDate();
        const r = seededRand(seed);
        let level = 0;
        if (r > 0.72) level = 1;
        if (r > 0.82) level = 2;
        if (r > 0.9) level = 3;
        if (r > 0.96) level = 4;
        if (d > today) level = 0;
        week.push({
          level,
          title: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        });
        if (day === 0 && d.getDate() <= 7) {
          ml.push({ week: w, label: d.toLocaleDateString("en-US", { month: "short" }) });
        }
        d.setDate(d.getDate() + 1);
      }
      wk.push(week);
    }
    setWeeks(wk);
    setMonths(ml);
  }, []);

  return (
    <div className="heatmap-wrap">
      <div
        className="heatmap-months"
        style={{ position: "relative", height: "16px" }}
      >
        {months.map((m, i) => (
          <span
            key={i}
            className="month-label"
            style={{ position: "absolute", left: `${m.week * CELL_W}px` }}
          >
            {m.label}
          </span>
        ))}
      </div>
      <div className="heatmap">
        {weeks.map((week, wi) => (
          <div key={wi} className="heatmap-week">
            {week.map((cell, ci) => (
              <div
                key={ci}
                className="heatmap-cell"
                data-level={cell.level || undefined}
                title={cell.title}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
