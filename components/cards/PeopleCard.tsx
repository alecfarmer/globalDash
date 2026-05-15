"use client";

import { Gift } from "lucide-react";
import { CardShell } from "./CardShell";
import { birthdays } from "@/lib/fixtures";

export function PeopleCard() {
  return (
    <CardShell span={{ col: 4 }} label="People" title="Upcoming birthdays">
      <ul className="flex flex-col gap-2">
        {birthdays.map((b) => (
          <li key={b.name} className="flex items-center gap-2.5 text-sm">
            <div
              className="w-7 h-7 rounded-full grid place-items-center text-[11px] font-medium shrink-0"
              style={{ background: "var(--bg-elev)", color: "var(--color-people)" }}
            >
              {b.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </div>
            <div className="flex-1 min-w-0">
              <div className="truncate" style={{ color: "var(--fg)" }}>
                {b.name}
              </div>
              <div className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                {new Date(b.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </div>
            </div>
            <span className="text-xs num flex items-center gap-1" style={{ color: "var(--color-people)" }}>
              <Gift className="w-3 h-3" />
              {b.days}d
            </span>
          </li>
        ))}
      </ul>
    </CardShell>
  );
}
