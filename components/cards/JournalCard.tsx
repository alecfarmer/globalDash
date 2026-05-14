"use client";

import { PenLine } from "lucide-react";
import { CardShell } from "./CardShell";
import { journalToday } from "@/lib/fixtures";

export function JournalCard() {
  return (
    <CardShell span={{ col: 4 }} label="Mind" title="Today's journal">
      <div className="flex flex-col gap-2">
        <div
          className="text-sm italic font-display leading-snug"
          style={{ color: "var(--fg-muted)" }}
        >
          "{journalToday.prompt}"
        </div>
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs self-start transition-colors"
          style={{
            background: "color-mix(in oklch, var(--color-mind), transparent 80%)",
            color: "var(--color-mind)",
            border: "1px solid color-mix(in oklch, var(--color-mind), transparent 70%)",
          }}
        >
          <PenLine className="w-3 h-3" />
          {journalToday.hasEntry ? "Continue entry" : "Start writing"}
        </button>
      </div>
    </CardShell>
  );
}
