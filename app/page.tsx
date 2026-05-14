import { TodayCard } from "@/components/cards/TodayCard";
import { NetWorthCard } from "@/components/cards/NetWorthCard";
import { SleepCard } from "@/components/cards/SleepCard";
import { MoodCard } from "@/components/cards/MoodCard";
import { SpendingCard } from "@/components/cards/SpendingCard";
import { WorkoutCard } from "@/components/cards/WorkoutCard";
import { TopTasksCard } from "@/components/cards/TopTasksCard";
import { BoardSummaryCard } from "@/components/cards/BoardSummaryCard";
import { HabitsCard } from "@/components/cards/HabitsCard";
import { ReadingCard } from "@/components/cards/ReadingCard";
import { PeopleCard } from "@/components/cards/PeopleCard";
import { TravelCard } from "@/components/cards/TravelCard";
import { JournalCard } from "@/components/cards/JournalCard";

export default function HomePage() {
  return (
    <div className="p-6 max-w-[1400px] mx-auto">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold tracking-tight">Home</h1>
          <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
            Everything in one glance. Click any card to drill in.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-12 grid-gap">
        {/* Pulse row */}
        <TodayCard />
        <NetWorthCard />
        <SleepCard />
        <MoodCard />

        {/* Money + Body */}
        <SpendingCard />
        <WorkoutCard />

        {/* Tasks + Board */}
        <TopTasksCard />
        <BoardSummaryCard />

        {/* Habits + Reading */}
        <HabitsCard />
        <ReadingCard />

        {/* Bottom row */}
        <PeopleCard />
        <TravelCard />
        <JournalCard />
      </div>
    </div>
  );
}
