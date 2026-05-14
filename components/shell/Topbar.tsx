"use client";

import { Search, Command } from "lucide-react";
import { VariantSwitcher } from "./VariantSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Topbar() {
  return (
    <header
      className="h-14 border-b flex items-center gap-3 px-4 sticky top-0 z-30 backdrop-blur"
      style={{ background: "color-mix(in oklch, var(--bg) 85%, transparent)", borderColor: "var(--border)" }}
    >
      <div className="flex-1 max-w-md relative">
        <Search
          className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
          style={{ color: "var(--fg-subtle)" }}
        />
        <input
          placeholder="Search or quick-capture (task:, journal:, expense:)"
          className="w-full pl-9 pr-16 py-1.5 text-sm rounded-lg outline-none focus:ring-1 transition-all"
          style={{
            background: "var(--bg-card)",
            color: "var(--fg)",
            border: "1px solid var(--border)",
          }}
        />
        <kbd
          className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono"
          style={{ background: "var(--bg-hover)", color: "var(--fg-subtle)", border: "1px solid var(--border)" }}
        >
          <Command className="w-2.5 h-2.5" />K
        </kbd>
      </div>

      <div className="flex items-center gap-2">
        <VariantSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
