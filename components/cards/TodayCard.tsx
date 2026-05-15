"use client";

import { CloudSun } from "lucide-react";
import { CardShell } from "./CardShell";
import { today } from "@/lib/fixtures";

export function TodayCard() {
  const date = today.date;
  const formatted = date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <CardShell span={{ col: 3 }} label="Today">
      <div className="flex flex-col gap-2">
        <div className="font-display text-lg leading-tight">{today.greeting}</div>
        <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
          {formatted}
        </div>
        <div className="flex items-center gap-2 mt-1 text-xs" style={{ color: "var(--fg-muted)" }}>
          <CloudSun className="w-4 h-4" style={{ color: "var(--color-body)" }} />
          <span className="num">{today.weather.temp}°F</span>
          <span>·</span>
          <span>{today.weather.conditions}</span>
        </div>
      </div>
    </CardShell>
  );
}
