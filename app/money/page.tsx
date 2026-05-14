import { CardShell } from "@/components/cards/CardShell";
import { NetWorthChart } from "@/components/money/NetWorthChart";
import { AccountsList } from "@/components/money/AccountsList";
import { TransactionsTable } from "@/components/money/TransactionsTable";
import { UpcomingBills } from "@/components/money/UpcomingBills";
import { SpendingCard } from "@/components/cards/SpendingCard";
import { netWorth, accounts } from "@/lib/fixtures";
import { formatCurrency, formatPct } from "@/lib/utils";

export default function MoneyPage() {
  const assets = accounts.filter((a) => a.balance > 0).reduce((s, a) => s + a.balance, 0);
  const liabilities = accounts.filter((a) => a.balance < 0).reduce((s, a) => s + Math.abs(a.balance), 0);
  const positive = netWorth.delta30d >= 0;

  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-5 flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div
            className="text-[10px] uppercase tracking-widest font-medium"
            style={{ color: "var(--color-money)" }}
          >
            Money
          </div>
          <h1 className="font-display text-3xl font-semibold tracking-tight mt-1">
            {formatCurrency(netWorth.total)}
          </h1>
          <div className="flex items-center gap-3 mt-1 text-sm">
            <span
              className="num font-medium"
              style={{ color: positive ? "var(--good)" : "var(--danger)" }}
            >
              {formatPct(netWorth.delta30d * 100)} 30d
            </span>
            <span style={{ color: "var(--fg-subtle)" }}>·</span>
            <span style={{ color: "var(--fg-muted)" }} className="num">
              Assets {formatCurrency(assets, { compact: true })}
            </span>
            <span style={{ color: "var(--fg-subtle)" }}>·</span>
            <span style={{ color: "var(--fg-muted)" }} className="num">
              Liab {formatCurrency(liabilities, { compact: true })}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-gap">
        <CardShell span={{ col: 12 }} label="Net worth" title="Last 28 days">
          <NetWorthChart />
        </CardShell>

        <CardShell span={{ col: 5 }} label="Accounts" title="Linked institutions">
          <AccountsList />
        </CardShell>

        <SpendingCard span={4} />

        <CardShell span={{ col: 3 }} label="Upcoming bills">
          <UpcomingBills />
        </CardShell>

        <CardShell span={{ col: 12 }} label="Recent" title="Transactions">
          <TransactionsTable />
        </CardShell>
      </div>
    </div>
  );
}
