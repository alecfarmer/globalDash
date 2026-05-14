"use client";

import { upcomingBills } from "@/lib/fixtures";
import { formatCurrency } from "@/lib/utils";

export function UpcomingBills() {
  return (
    <ul className="flex flex-col gap-2">
      {upcomingBills.map((b) => {
        const due = new Date(b.due);
        const days = Math.round((due.getTime() - new Date("2026-05-14").getTime()) / 86_400_000);
        return (
          <li
            key={b.name}
            className="flex items-center justify-between py-2 px-3 rounded-lg"
            style={{ background: "var(--bg-elev)", border: "1px solid var(--border)" }}
          >
            <div>
              <div className="text-sm" style={{ color: "var(--fg)" }}>
                {b.name}
              </div>
              <div className="text-xs num" style={{ color: days <= 7 ? "var(--warn)" : "var(--fg-subtle)" }}>
                in {days}d ·{" "}
                {due.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
              </div>
            </div>
            <div className="num text-sm font-medium" style={{ color: "var(--fg)" }}>
              {formatCurrency(b.amount)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
