"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { netWorth } from "@/lib/fixtures";
import { formatCurrency } from "@/lib/utils";

export function NetWorthChart() {
  return (
    <div style={{ height: 260, width: "100%" }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={netWorth.series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="nw-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--color-money)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="var(--color-money)" stopOpacity={0.02} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
          <XAxis
            dataKey="day"
            tickFormatter={(d) => `D${d}`}
            stroke="var(--fg-subtle)"
            tick={{ fontSize: 10 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tickFormatter={(v) => formatCurrency(v, { compact: true })}
            stroke="var(--fg-subtle)"
            tick={{ fontSize: 10 }}
            tickLine={false}
            axisLine={false}
            width={48}
          />
          <Tooltip
            contentStyle={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: 8,
              fontSize: 12,
            }}
            labelFormatter={(d) => `Day ${d}`}
            formatter={(v: number) => [formatCurrency(v), "Net worth"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="var(--color-money)"
            strokeWidth={2}
            fill="url(#nw-grad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
