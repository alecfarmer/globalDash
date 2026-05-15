"use client";

import { Moon } from "lucide-react";
import { CardShell } from "./CardShell";
import { sleep } from "@/lib/fixtures";
import { useVariant } from "@/components/variant/VariantProvider";
import { Ring } from "./Ring";

export function SleepCard() {
  const { variant } = useVariant();
  const { lastNight, week } = sleep;
  const avg = week.reduce((a, b) => a + b.hours, 0) / week.length;

  return (
    <CardShell span={{ col: 3 }} label="Sleep" title="Last night">
      <div className="flex items-center gap-4">
        {variant === "playful" ? (
          <Ring
            value={lastNight.hours}
            max={9}
            color="var(--color-mind)"
            showValue={lastNight.hours.toFixed(1)}
            size={72}
            thickness={9}
          />
        ) : (
          <div className="flex flex-col gap-0.5">
            <div className="kpi num" style={{ color: "var(--color-mind)" }}>
              {lastNight.hours.toFixed(1)}
              <span className="text-sm font-normal ml-1" style={{ color: "var(--fg-subtle)" }}>
                hrs
              </span>
            </div>
            <div className="text-xs num" style={{ color: "var(--fg-muted)" }}>
              Quality {lastNight.quality}
            </div>
          </div>
        )}

        <div className="flex-1 flex items-end gap-1 h-12">
          {week.map((d, i) => {
            const h = (d.hours / 9) * 100;
            const isToday = i === week.length - 1;
            return (
              <div
                key={i}
                className="flex-1 rounded-sm"
                style={{
                  height: `${h}%`,
                  background: isToday ? "var(--color-mind)" : "var(--border-strong)",
                  opacity: isToday ? 1 : 0.6,
                }}
                title={`${d.hours}h`}
              />
            );
          })}
        </div>
      </div>
      <div className="text-xs" style={{ color: "var(--fg-subtle)" }}>
        7-day avg <span className="num" style={{ color: "var(--fg-muted)" }}>{avg.toFixed(1)}h</span>
        <span className="mx-1">·</span>
        <Moon className="w-3 h-3 inline" /> Deep <span className="num">{lastNight.deep}h</span>
      </div>
    </CardShell>
  );
}
