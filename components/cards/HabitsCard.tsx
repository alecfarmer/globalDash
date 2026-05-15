"use client";

import { CardShell } from "./CardShell";
import { habits } from "@/lib/fixtures";
import { useVariant } from "@/components/variant/VariantProvider";
import { Ring } from "./Ring";
import { Flame } from "lucide-react";

export function HabitsCard() {
  const { variant } = useVariant();

  return (
    <CardShell span={{ col: 6 }} label="Doing" title="Habits this week">
      {variant === "playful" ? (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {habits.map((h) => (
            <div key={h.name} className="flex flex-col items-center gap-1.5">
              <Ring
                value={h.completed}
                max={h.target}
                size={56}
                thickness={7}
                color={`var(--color-${h.color})`}
                showValue={`${h.completed}/${h.target}`}
              />
              <div className="text-[10px] text-center font-medium truncate w-full" style={{ color: "var(--fg-muted)" }}>
                {h.name}
              </div>
            </div>
          ))}
        </div>
      ) : variant === "dense" ? (
        <div className="grid grid-cols-2 gap-1.5">
          {habits.map((h) => (
            <div
              key={h.name}
              className="flex items-center gap-2 py-1 px-2 rounded text-xs"
              style={{ background: "var(--bg-elev)" }}
            >
              <span className="flex-1 truncate" style={{ color: "var(--fg-muted)" }}>
                {h.name}
              </span>
              <span className="flex gap-0.5">
                {Array.from({ length: h.target }).map((_, i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-sm"
                    style={{
                      background: i < h.completed ? `var(--color-${h.color})` : "var(--border-strong)",
                    }}
                  />
                ))}
              </span>
              <span className="num text-[10px] flex items-center gap-0.5" style={{ color: "var(--fg-subtle)" }}>
                <Flame className="w-2.5 h-2.5" />
                {h.streak}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {habits.map((h) => (
            <div key={h.name} className="flex items-center gap-3">
              <span className="text-sm flex-1" style={{ color: "var(--fg)" }}>
                {h.name}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: h.target }).map((_, i) => (
                  <span
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{
                      background: i < h.completed ? `var(--color-${h.color})` : "var(--border-strong)",
                    }}
                  />
                ))}
              </div>
              <span
                className="num text-xs flex items-center gap-0.5 w-8 justify-end"
                style={{ color: "var(--fg-muted)" }}
              >
                <Flame className="w-3 h-3" />
                {h.streak}
              </span>
            </div>
          ))}
        </div>
      )}
    </CardShell>
  );
}
