"use client";

import { Plane } from "lucide-react";
import { CardShell } from "./CardShell";
import { nextTrip } from "@/lib/fixtures";

export function TravelCard() {
  return (
    <CardShell span={{ col: 4 }} label="Travel" title="Next trip">
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-lg grid place-items-center shrink-0"
          style={{ background: "color-mix(in oklch, var(--color-travel), transparent 75%)" }}
        >
          <Plane className="w-5 h-5" style={{ color: "var(--color-travel)" }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display text-base truncate">{nextTrip.destination}</div>
          <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
            {nextTrip.dates}
          </div>
        </div>
        <div className="text-right">
          <div className="kpi num" style={{ color: "var(--color-travel)", fontSize: "1.5rem" }}>
            {nextTrip.daysAway}
          </div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color: "var(--fg-subtle)" }}>
            days
          </div>
        </div>
      </div>
    </CardShell>
  );
}
