"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wallet,
  Activity,
  BookOpen,
  CheckSquare,
  Kanban,
  Users,
  Plane,
  Settings,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home", icon: LayoutDashboard, color: "var(--accent)" },
  { href: "/money", label: "Money", icon: Wallet, color: "var(--color-money)" },
  { href: "/body", label: "Body", icon: Activity, color: "var(--color-body)" },
  { href: "/mind", label: "Mind", icon: BookOpen, color: "var(--color-mind)" },
  { href: "/doing", label: "Doing", icon: CheckSquare, color: "var(--color-doing)" },
  { href: "/board", label: "Board", icon: Kanban, color: "var(--color-board)" },
  { href: "/people", label: "People", icon: Users, color: "var(--color-people)" },
  { href: "/travel", label: "Travel", icon: Plane, color: "var(--color-travel)" },
] as const;

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden md:flex flex-col w-56 shrink-0 border-r"
      style={{ background: "var(--bg-elev)", borderColor: "var(--border)" }}
    >
      <div className="px-5 py-5 flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-lg grid place-items-center"
          style={{ background: "var(--accent)", color: "var(--accent-fg)" }}
        >
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="font-display font-semibold tracking-tight text-lg">globalDash</div>
      </div>

      <nav className="px-2 flex-1 overflow-y-auto">
        <div className="text-[10px] tracking-widest font-medium uppercase px-3 py-2" style={{ color: "var(--fg-subtle)" }}>
          Areas
        </div>
        <ul className="flex flex-col gap-0.5">
          {NAV.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                    active ? "font-medium" : "font-normal"
                  )}
                  style={{
                    background: active ? "var(--bg-hover)" : "transparent",
                    color: active ? "var(--fg)" : "var(--fg-muted)",
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color: item.color }} />
                  <span>{item.label}</span>
                  {active && (
                    <span
                      className="ml-auto w-1.5 h-1.5 rounded-full"
                      style={{ background: item.color }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-2 border-t" style={{ borderColor: "var(--border)" }}>
        <Link
          href="/settings"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors"
          style={{ color: "var(--fg-muted)" }}
        >
          <Settings className="w-4 h-4" />
          Settings
        </Link>
      </div>
    </aside>
  );
}
