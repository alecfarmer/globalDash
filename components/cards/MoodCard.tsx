"use client";

import { CardShell } from "./CardShell";
import { mood } from "@/lib/fixtures";

export function MoodCard() {
  const max = 10;
  return (
    <CardShell span={{ col: 3 }} label="Mood">
      <div className="flex items-center gap-3">
        <div className="kpi num" style={{ color: "var(--color-mind)" }}>
          {mood.today}
          <span className="text-sm font-normal ml-0.5" style={{ color: "var(--fg-subtle)" }}>
            /10
          </span>
        </div>
        <div className="flex-1 flex items-end gap-1 h-10">
          {mood.week.map((m, i) => {
            const isToday = i === mood.week.length - 1;
            return (
              <div
                key={i}
                className="flex-1 rounded-sm transition-all"
                style={{
                  height: `${(m / max) * 100}%`,
                  background: isToday ? "var(--color-mind)" : "var(--border-strong)",
                  opacity: isToday ? 1 : 0.6,
                }}
              />
            );
          })}
        </div>
      </div>
      <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
        7-day · steady · ↑ 0.4 vs last wk
      </div>
    </CardShell>
  );
}
