"use client";

import { Bot, Play, X, CheckCircle2, Info } from "lucide-react";
import type { BoardCard as BoardCardType } from "@/lib/fixtures";
import { agentRunsExample } from "@/lib/fixtures";

export function AgentRunsPanel({
  card,
  onClose,
}: {
  card: BoardCardType;
  onClose: () => void;
}) {
  const runs = card.agentRuns && card.agentRuns > 0 ? agentRunsExample.slice(0, card.agentRuns) : [];

  return (
    <aside
      className="w-96 shrink-0 border-l flex flex-col"
      style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center gap-1.5">
          <Bot className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} />
          <div className="text-xs font-medium tracking-wide uppercase" style={{ color: "var(--fg-subtle)" }}>
            Card details
          </div>
        </div>
        <button onClick={onClose} className="w-6 h-6 grid place-items-center rounded" style={{ color: "var(--fg-subtle)" }}>
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-4 overflow-y-auto">
        <div>
          <div className="text-base font-display font-medium leading-snug">{card.title}</div>
          {card.description && (
            <div className="text-xs mt-1.5" style={{ color: "var(--fg-muted)" }}>
              {card.description}
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          {card.assignee && (
            <div className="flex flex-col gap-0.5">
              <span style={{ color: "var(--fg-subtle)" }}>Assignee</span>
              <span className="font-mono" style={{ color: "var(--fg)" }}>
                {card.assignee}
              </span>
            </div>
          )}
          {card.dueDate && (
            <div className="flex flex-col gap-0.5">
              <span style={{ color: "var(--fg-subtle)" }}>Due</span>
              <span className="num" style={{ color: "var(--fg)" }}>
                {new Date(card.dueDate).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          )}
          {card.estimate && (
            <div className="flex flex-col gap-0.5">
              <span style={{ color: "var(--fg-subtle)" }}>Estimate</span>
              <span className="num" style={{ color: "var(--fg)" }}>
                {card.estimate}
              </span>
            </div>
          )}
        </div>

        {/* Agent runs */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-medium uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
              Agent runs
            </div>
            <button
              className="flex items-center gap-1 text-xs px-2 py-1 rounded-md transition-colors"
              style={{
                background: "color-mix(in oklch, var(--accent), transparent 80%)",
                color: "var(--accent)",
                border: "1px solid color-mix(in oklch, var(--accent), transparent 60%)",
              }}
            >
              <Play className="w-2.5 h-2.5" />
              Run agent
            </button>
          </div>

          {runs.length === 0 ? (
            <div
              className="text-xs p-3 rounded-lg text-center"
              style={{ color: "var(--fg-subtle)", background: "var(--bg-card)", border: "1px dashed var(--border)" }}
            >
              No agent runs yet. Click "Run agent" to delegate this card.
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {runs.map((r) => (
                <li
                  key={r.id}
                  className="rounded-lg p-3 flex flex-col gap-1.5"
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
                >
                  <div className="flex items-center gap-1.5">
                    {r.status === "success" ? (
                      <CheckCircle2 className="w-3.5 h-3.5" style={{ color: "var(--good)" }} />
                    ) : (
                      <Info className="w-3.5 h-3.5" style={{ color: "var(--warn)" }} />
                    )}
                    <span className="text-xs font-medium font-mono" style={{ color: "var(--fg)" }}>
                      {r.agent}
                    </span>
                    <span className="ml-auto text-[10px] num" style={{ color: "var(--fg-subtle)" }}>
                      {new Date(r.timestamp).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "numeric",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                  <div className="text-xs" style={{ color: "var(--fg-muted)" }}>
                    {r.action}
                  </div>
                  <div
                    className="text-xs p-2 rounded mt-1 font-mono"
                    style={{
                      background: "var(--bg)",
                      color: "var(--fg)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {r.result}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* API endpoint hint */}
        <div className="mt-2 p-3 rounded-lg text-[10px] font-mono" style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--fg-muted)" }}>
          <div style={{ color: "var(--fg-subtle)" }} className="mb-1">API endpoint</div>
          POST /api/v1/board/cards/{card.id}/agent-runs
        </div>
      </div>
    </aside>
  );
}
