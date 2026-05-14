"use client";

import { Bot, Calendar, Clock, MessageSquare, Paperclip } from "lucide-react";
import type { BoardCard as BoardCardType } from "@/lib/fixtures";

export function BoardCard({
  card,
  onSelect,
  selected,
}: {
  card: BoardCardType;
  onSelect: () => void;
  selected: boolean;
}) {
  return (
    <button
      onClick={onSelect}
      className="w-full text-left rounded-lg p-3 flex flex-col gap-2 transition-all"
      style={{
        background: selected ? "var(--bg-hover)" : "var(--bg-card)",
        border: `1px solid ${selected ? "var(--accent)" : "var(--border)"}`,
      }}
    >
      <div className="flex flex-wrap gap-1">
        {card.labels.map((l) => (
          <span
            key={l.name}
            className="text-[10px] uppercase tracking-widest font-medium px-1.5 py-0.5 rounded"
            style={{
              background: `color-mix(in oklch, var(--color-${l.color}, var(--accent)), transparent 80%)`,
              color: `var(--color-${l.color}, var(--accent))`,
            }}
          >
            {l.name}
          </span>
        ))}
      </div>

      <div className="text-sm leading-snug" style={{ color: "var(--fg)" }}>
        {card.title}
      </div>

      {card.description && (
        <div className="text-xs line-clamp-2" style={{ color: "var(--fg-subtle)" }}>
          {card.description}
        </div>
      )}

      <div className="flex items-center gap-3 text-xs mt-1 flex-wrap" style={{ color: "var(--fg-subtle)" }}>
        {card.dueDate && (
          <span className="flex items-center gap-1 num">
            <Calendar className="w-3 h-3" />
            {new Date(card.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </span>
        )}
        {card.estimate && (
          <span className="flex items-center gap-1 num">
            <Clock className="w-3 h-3" />
            {card.estimate}
          </span>
        )}
        {card.comments != null && card.comments > 0 && (
          <span className="flex items-center gap-1 num">
            <MessageSquare className="w-3 h-3" />
            {card.comments}
          </span>
        )}
        {card.attachments != null && card.attachments > 0 && (
          <span className="flex items-center gap-1 num">
            <Paperclip className="w-3 h-3" />
            {card.attachments}
          </span>
        )}
        {card.agentRuns != null && card.agentRuns > 0 && (
          <span className="flex items-center gap-1 num ml-auto" style={{ color: "var(--accent)" }}>
            <Bot className="w-3 h-3" />
            {card.agentRuns}
          </span>
        )}
      </div>

      {card.assignee && (
        <div className="text-xs font-mono" style={{ color: "var(--fg-subtle)" }}>
          {card.assignee}
        </div>
      )}
    </button>
  );
}
