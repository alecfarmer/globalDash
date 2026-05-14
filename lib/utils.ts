import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(n: number, opts?: { compact?: boolean }) {
  if (opts?.compact) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(n);
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatNumber(n: number, opts?: { compact?: boolean; decimals?: number }) {
  return new Intl.NumberFormat("en-US", {
    notation: opts?.compact ? "compact" : undefined,
    maximumFractionDigits: opts?.decimals ?? 0,
  }).format(n);
}

export function formatPct(n: number, decimals = 1) {
  return `${n >= 0 ? "+" : ""}${n.toFixed(decimals)}%`;
}

export function formatRelativeDate(date: Date) {
  const now = new Date();
  const diff = Math.round((date.getTime() - now.getTime()) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (Math.abs(diff) < 1) return "today";
  if (Math.abs(diff) < 7) return rtf.format(diff, "day");
  if (Math.abs(diff) < 30) return rtf.format(Math.round(diff / 7), "week");
  return rtf.format(Math.round(diff / 30), "month");
}
