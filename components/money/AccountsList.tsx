"use client";

import { Banknote, PiggyBank, TrendingUp, Wallet, CreditCard } from "lucide-react";
import { accounts } from "@/lib/fixtures";
import { formatCurrency } from "@/lib/utils";

const ICONS = {
  checking: Banknote,
  savings: PiggyBank,
  investment: TrendingUp,
  retirement: TrendingUp,
  credit: CreditCard,
} as const;

export function AccountsList() {
  return (
    <ul className="flex flex-col">
      {accounts.map((a, i) => {
        const Icon = ICONS[a.type as keyof typeof ICONS] ?? Wallet;
        const negative = a.balance < 0;
        return (
          <li
            key={a.id}
            className="flex items-center gap-3 py-2.5"
            style={{
              borderBottom: i < accounts.length - 1 ? "1px solid var(--border)" : "none",
            }}
          >
            <div
              className="w-8 h-8 rounded-lg grid place-items-center shrink-0"
              style={{ background: "var(--bg-elev)", color: "var(--color-money)" }}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm truncate" style={{ color: "var(--fg)" }}>
                {a.name}
              </div>
              <div className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                {a.institution} · {a.type}
              </div>
            </div>
            <div
              className="text-sm font-medium num"
              style={{ color: negative ? "var(--danger)" : "var(--fg)" }}
            >
              {formatCurrency(a.balance)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
