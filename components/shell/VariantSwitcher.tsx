"use client";

import { useVariant, type Variant } from "@/components/variant/VariantProvider";

const OPTIONS: { key: Variant; label: string; hint: string }[] = [
  { key: "calm", label: "Calm", hint: "Whitespace, serif headings, fewer cards" },
  { key: "dense", label: "Dense", hint: "Bloomberg-ish, monospace, max info" },
  { key: "playful", label: "Playful", hint: "Colors, rings, big numbers" },
];

export function VariantSwitcher() {
  const { variant, setVariant } = useVariant();

  return (
    <div
      className="flex items-center rounded-lg p-0.5"
      style={{ background: "var(--bg-card)", border: "1px solid var(--border)" }}
    >
      {OPTIONS.map((opt) => {
        const active = variant === opt.key;
        return (
          <button
            key={opt.key}
            onClick={() => setVariant(opt.key)}
            title={opt.hint}
            className="px-2.5 py-1 text-xs rounded-md transition-all font-medium"
            style={{
              background: active ? "var(--bg-hover)" : "transparent",
              color: active ? "var(--fg)" : "var(--fg-muted)",
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
