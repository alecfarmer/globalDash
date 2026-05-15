"use client";

import { CardShell } from "./CardShell";
import { budgets } from "@/lib/fixtures";
import { formatCurrency } from "@/lib/utils";

export function SpendingCard({ span = 6 }: { span?: number }) {
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);
  const pct = totalSpent / totalBudget;

  return (
    <CardShell
      span={{ col: span }}
      label="Spending"
      title="May vs budget"
      action={
        <div className="text-xs num" style={{ color: "var(--fg-muted)" }}>
          <span style={{ color: pct > 1 ? "var(--danger)" : "var(--fg)" }} className="font-medium">
            {formatCurrency(totalSpent)}
          </span>
          <span style={{ color: "var(--fg-subtle)" }}> / {formatCurrency(totalBudget)}</span>
        </div>
      }
    >
      <div className="flex flex-col gap-2.5">
        {budgets.map((b) => {
          const p = Math.min(1.2, b.spent / b.budget);
          const over = b.spent > b.budget;
          return (
            <div key={b.name} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--fg-muted)" }}>{b.name}</span>
                <span className="num" style={{ color: over ? "var(--danger)" : "var(--fg)" }}>
                  {formatCurrency(b.spent)}
                  <span style={{ color: "var(--fg-subtle)" }}> / {formatCurrency(b.budget)}</span>
                </span>
              </div>
              <div
                className="h-1.5 rounded-full overflow-hidden"
                style={{ background: "var(--border)" }}
              >
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, p * 100)}%`,
                    background: over ? "var(--danger)" : `var(--color-${b.color})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </CardShell>
  );
}
