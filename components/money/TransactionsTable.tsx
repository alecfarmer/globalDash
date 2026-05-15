"use client";

import { transactions } from "@/lib/fixtures";
import { formatCurrency } from "@/lib/utils";

export function TransactionsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr
            className="text-[10px] uppercase tracking-widest"
            style={{ color: "var(--fg-subtle)", borderBottom: "1px solid var(--border)" }}
          >
            <th className="text-left font-medium py-2 px-2">Date</th>
            <th className="text-left font-medium py-2 px-2">Merchant</th>
            <th className="text-left font-medium py-2 px-2">Category</th>
            <th className="text-left font-medium py-2 px-2">Account</th>
            <th className="text-right font-medium py-2 px-2">Amount</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => {
            const income = t.amount > 0;
            return (
              <tr
                key={t.id}
                style={{
                  borderBottom: "1px solid var(--border)",
                }}
                className="hover:bg-[var(--bg-hover)]"
              >
                <td className="py-2 px-2 num text-xs" style={{ color: "var(--fg-subtle)" }}>
                  {new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </td>
                <td className="py-2 px-2" style={{ color: "var(--fg)" }}>
                  {t.merchant}
                </td>
                <td className="py-2 px-2 text-xs" style={{ color: "var(--fg-muted)" }}>
                  {t.category}
                </td>
                <td className="py-2 px-2 text-xs" style={{ color: "var(--fg-subtle)" }}>
                  {t.account}
                </td>
                <td
                  className="py-2 px-2 num text-right font-medium"
                  style={{ color: income ? "var(--good)" : "var(--fg)" }}
                >
                  {income ? "+" : ""}
                  {formatCurrency(t.amount)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
