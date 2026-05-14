"use client";

import { Dumbbell } from "lucide-react";
import { CardShell } from "./CardShell";
import { workouts } from "@/lib/fixtures";
import { useVariant } from "@/components/variant/VariantProvider";
import { Ring } from "./Ring";

export function WorkoutCard() {
  const { variant } = useVariant();
  return (
    <CardShell span={{ col: 6 }} label="Body" title="This week's workouts">
      <div className="flex items-center gap-5">
        {variant === "playful" ? (
          <Ring
            value={workouts.thisWeek}
            max={workouts.goal}
            color="var(--color-body)"
            showValue={`${workouts.thisWeek}/${workouts.goal}`}
            size={84}
            thickness={10}
          />
        ) : (
          <div className="flex flex-col gap-0.5">
            <div className="kpi num" style={{ color: "var(--color-body)" }}>
              {workouts.thisWeek}
              <span className="text-base font-normal ml-1" style={{ color: "var(--fg-subtle)" }}>
                /{workouts.goal}
              </span>
            </div>
            <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
              one to go
            </div>
          </div>
        )}

        <div className="flex-1 flex flex-col gap-1.5 min-w-0">
          {workouts.recent.slice(0, 3).map((w) => (
            <div key={w.date} className="flex items-center gap-2 text-xs min-w-0">
              <Dumbbell className="w-3 h-3 shrink-0" style={{ color: "var(--color-body)" }} />
              <span className="truncate flex-1" style={{ color: "var(--fg)" }}>
                {w.type}
              </span>
              <span className="num shrink-0" style={{ color: "var(--fg-muted)" }}>
                {w.duration}m
              </span>
              <span className="num shrink-0" style={{ color: "var(--fg-subtle)" }}>
                {w.calories}c
              </span>
            </div>
          ))}
        </div>
      </div>
    </CardShell>
  );
}
