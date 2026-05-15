"use client";

import { useState } from "react";
import { Plus, Bot } from "lucide-react";
import { board, type BoardCard as BoardCardType } from "@/lib/fixtures";
import { BoardCard } from "./BoardCard";
import { AgentRunsPanel } from "./AgentRunsPanel";

export function KanbanBoard() {
  const [selected, setSelected] = useState<BoardCardType | null>(board.columns[1].cards[0]);

  return (
    <div className="flex flex-1 min-h-0">
      <div className="flex-1 overflow-x-auto p-6">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">{board.name}</h1>
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              Drag cards across columns. Cards with <Bot className="w-3 h-3 inline" /> have agents attached.
            </p>
          </div>
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-colors"
            style={{
              background: "var(--accent)",
              color: "var(--accent-fg)",
              fontWeight: 500,
            }}
          >
            <Plus className="w-3.5 h-3.5" />
            New card
          </button>
        </div>

        <div className="flex gap-3 min-w-fit pb-4">
          {board.columns.map((col, i) => {
            const accentMap = ["var(--fg-subtle)", "var(--color-doing)", "var(--warn)", "var(--good)"];
            return (
              <div key={col.id} className="w-72 shrink-0 flex flex-col gap-2">
                <div
                  className="flex items-center justify-between px-2 py-1.5 rounded-md"
                  style={{ background: "var(--bg-elev)" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: accentMap[i] }} />
                    <span className="text-xs font-medium uppercase tracking-widest" style={{ color: accentMap[i] }}>
                      {col.name}
                    </span>
                    <span className="text-xs num" style={{ color: "var(--fg-subtle)" }}>
                      {col.cards.length}
                    </span>
                  </div>
                  <button style={{ color: "var(--fg-subtle)" }}>
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  {col.cards.map((card) => (
                    <BoardCard
                      key={card.id}
                      card={card}
                      onSelect={() => setSelected(card)}
                      selected={selected?.id === card.id}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {selected && <AgentRunsPanel card={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
