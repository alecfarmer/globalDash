"use client";

import { CardShell } from "./CardShell";
import { topTasks } from "@/lib/fixtures";

export function TopTasksCard() {
  return (
    <CardShell span={{ col: 6 }} label="Doing" title="Top tasks today">
      <ul className="flex flex-col gap-1.5">
        {topTasks.map((t) => (
          <li key={t.id} className="flex items-center gap-2.5 text-sm py-1 px-1">
            <input
              type="checkbox"
              className="w-4 h-4 rounded"
              style={{ accentColor: "var(--color-doing)" }}
            />
            <div className="flex-1 min-w-0">
              <div className="truncate" style={{ color: "var(--fg)" }}>
                {t.title}
              </div>
              <div className="text-xs flex items-center gap-1.5" style={{ color: "var(--fg-subtle)" }}>
                <span>{t.project}</span>
                <span>·</span>
                <span
                  className="font-medium"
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
    </CardShell>
  );
}
