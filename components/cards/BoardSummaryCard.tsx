"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CardShell } from "./CardShell";
import { board } from "@/lib/fixtures";

export function BoardSummaryCard() {
  return (
    <CardShell
      span={{ col: 6 }}
      label="Board"
      title={board.name}
      action={
        <Link href="/board" className="text-xs flex items-center gap-0.5" style={{ color: "var(--fg-subtle)" }}>
          Open <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="grid grid-cols-4 gap-2">
        {board.columns.map((col, i) => {
          const colors = ["var(--fg-subtle)", "var(--color-doing)", "var(--warn)", "var(--good)"];
          return (
            <div
              key={col.id}
              className="rounded-lg p-2.5 flex flex-col gap-1"
              style={{ background: "var(--bg-elev)", border: "1px solid var(--border)" }}
            >
              <div className="text-[10px] uppercase tracking-widest" style={{ color: colors[i] }}>
                {col.name}
              </div>
              <div className="kpi num text-2xl" style={{ color: "var(--fg)" }}>
                {col.cards.length}
              </div>
              <div className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                {col.cards.filter((c) => c.agentRuns && c.agentRuns > 0).length} w/ agent
              </div>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
}
