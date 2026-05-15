"use client";

import { useState } from "react";
import { PanelRightOpen, PanelRightClose, Bot, ListTodo, Plus } from "lucide-react";
import { agentFeed, topTasks } from "@/lib/fixtures";

export function RightRail() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <div
        className="hidden lg:flex w-10 shrink-0 border-l flex-col items-center pt-4"
        style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
      >
        <button
          onClick={() => setOpen(true)}
          className="w-8 h-8 grid place-items-center rounded-lg"
          style={{ color: "var(--fg-muted)" }}
          title="Open right rail"
        >
          <PanelRightOpen className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <aside
      className="hidden lg:flex w-72 shrink-0 border-l flex-col"
      style={{ borderColor: "var(--border)", background: "var(--bg-elev)" }}
    >
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--border)" }}>
        <div className="text-xs font-medium tracking-wide uppercase" style={{ color: "var(--fg-subtle)" }}>
          Today
        </div>
        <button
          onClick={() => setOpen(false)}
          className="w-7 h-7 grid place-items-center rounded-md"
          style={{ color: "var(--fg-subtle)" }}
        >
          <PanelRightClose className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-5 overflow-y-auto">
        {/* Quick capture */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-medium" style={{ color: "var(--fg-muted)" }}>
              Quick capture
            </div>
            <Plus className="w-3.5 h-3.5" style={{ color: "var(--fg-subtle)" }} />
          </div>
          <textarea
            placeholder="task: reply to mom&#10;journal: ...&#10;expense: 12.50 coffee"
            rows={3}
            className="w-full text-xs rounded-lg p-2.5 outline-none resize-none"
            style={{
              background: "var(--bg-card)",
              color: "var(--fg)",
              border: "1px solid var(--border)",
              fontFamily: "var(--font-mono)",
            }}
          />
        </div>

        {/* Top tasks */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <ListTodo className="w-3.5 h-3.5" style={{ color: "var(--fg-subtle)" }} />
            <div className="text-xs font-medium" style={{ color: "var(--fg-muted)" }}>
              Top 3 tasks
            </div>
          </div>
          <ul className="flex flex-col gap-1">
            {topTasks.map((t) => (
              <li
                key={t.id}
                className="flex items-start gap-2 text-xs py-1.5 px-2 rounded-md"
                style={{ color: "var(--fg)" }}
              >
                <input type="checkbox" className="mt-0.5" />
                <div className="flex-1 min-w-0">
                  <div className="truncate">{t.title}</div>
                  <div className="flex items-center gap-1.5 mt-0.5" style={{ color: "var(--fg-subtle)" }}>
                    <span>{t.project}</span>
                    <span>·</span>
                    <span
                      style={{
                        color:
                          t.due === "overdue" ? "var(--danger)" : t.due === "today" ? "var(--warn)" : undefined,
                      }}
                    >
                      {t.due}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Agent activity */}
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Bot className="w-3.5 h-3.5" style={{ color: "var(--fg-subtle)" }} />
            <div className="text-xs font-medium" style={{ color: "var(--fg-muted)" }}>
              Agent activity
            </div>
          </div>
          <ul className="flex flex-col gap-2.5">
            {agentFeed.map((a, i) => (
              <li key={i} className="text-xs">
                <div className="flex items-center gap-1.5">
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full animate-pulse-ring"
                    style={{ background: "var(--accent)" }}
                  />
                  <span className="font-medium" style={{ color: "var(--fg)" }}>
                    {a.agent}
                  </span>
                  <span className="ml-auto" style={{ color: "var(--fg-subtle)" }}>
                    {a.time}
                  </span>
                </div>
                <div className="ml-3 mt-0.5" style={{ color: "var(--fg-muted)" }}>
                  {a.action}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
