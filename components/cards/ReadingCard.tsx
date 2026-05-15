"use client";

import { BookOpen } from "lucide-react";
import { CardShell } from "./CardShell";
import { reading } from "@/lib/fixtures";

export function ReadingCard() {
  return (
    <CardShell span={{ col: 6 }} label="Mind" title="Currently reading">
      <ul className="flex flex-col gap-3">
        {reading.map((r) => (
          <li key={r.title} className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--color-mind)" }} />
                <div className="min-w-0">
                  <div className="text-sm truncate" style={{ color: "var(--fg)" }}>
                    {r.title}
                  </div>
                  <div className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                    {r.author}
                  </div>
                </div>
              </div>
              <div className="text-xs num shrink-0" style={{ color: "var(--fg-muted)" }}>
                {Math.round(r.progress * 100)}%
              </div>
            </div>
            <div className="h-1 rounded-full" style={{ background: "var(--border)" }}>
              <div
                className="h-full rounded-full"
                style={{
                  width: `${r.progress * 100}%`,
                  background: "var(--color-mind)",
                }}
              />
            </div>
          </li>
        ))}
      </ul>
    </CardShell>
  );
}
