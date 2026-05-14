"use client";

import { cn } from "@/lib/utils";

export function CardShell({
  children,
  className,
  accent,
  span,
  label,
  title,
  action,
}: {
  children: React.ReactNode;
  className?: string;
  accent?: string;
  span?: { col?: number; row?: number };
  label?: string;
  title?: string;
  action?: React.ReactNode;
}) {
  const style: React.CSSProperties = {
    gridColumn: span?.col ? `span ${span.col} / span ${span.col}` : undefined,
    gridRow: span?.row ? `span ${span.row} / span ${span.row}` : undefined,
  };
  if (accent) (style as Record<string, string>)["--accent"] = accent;

  return (
    <section className={cn("card flex flex-col gap-3 min-w-0", className)} style={style}>
      {(label || title || action) && (
        <header className="flex items-start justify-between gap-2">
          <div className="flex flex-col gap-0.5 min-w-0">
            {label && (
              <div
                className="text-label text-[10px] font-medium uppercase tracking-widest"
                style={{ color: "var(--fg-subtle)" }}
              >
                {label}
              </div>
            )}
            {title && (
              <div className="text-sm font-medium font-display truncate" style={{ color: "var(--fg)" }}>
                {title}
              </div>
            )}
          </div>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
