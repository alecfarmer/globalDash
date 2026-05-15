"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CardShell } from "./CardShell";
import { Sparkline } from "./Sparkline";
import { netWorth } from "@/lib/fixtures";
import { formatCurrency, formatPct } from "@/lib/utils";

export function NetWorthCard() {
  const positive = netWorth.delta30d >= 0;
  return (
    <CardShell
      span={{ col: 3 }}
      label="Net worth"
      action={
        <Link href="/money" className="text-xs flex items-center gap-0.5" style={{ color: "var(--fg-subtle)" }}>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      }
    >
      <div className="flex flex-col gap-1">
        <div className="kpi num" style={{ color: "var(--color-money)" }}>
          {formatCurrency(netWorth.total)}
        </div>
        <div className="text-xs num" style={{ color: positive ? "var(--good)" : "var(--danger)" }}>
          {formatPct(netWorth.delta30d * 100)} 30d
        </div>
      </div>
      <Sparkline data={netWorth.series.map((d) => ({ value: d.value }))} color="var(--color-money)" height={40} />
    </CardShell>
  );
}
