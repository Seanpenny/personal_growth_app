import { useMemo, useState } from "react";
import { Card } from "@/components/Card";
import { useAppStore } from "@/store/AppStore";
import { addDays, formatShortMonth, todayIso } from "@/utils/date";

function firstOfMonth(input: Date): Date {
  return new Date(input.getFullYear(), input.getMonth(), 1);
}

function toIsoLocal(date: Date): string {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).toISOString().split("T")[0];
}

export function LogsPage() {
  const { state } = useAppStore();
  const [viewDate, setViewDate] = useState(firstOfMonth(new Date()));
  const monthStart = firstOfMonth(viewDate);
  const monthLabel = formatShortMonth(toIsoLocal(monthStart));
  const startWeekday = monthStart.getDay();
  const daysInMonth = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0).getDate();
  const cells = [...Array(startWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const today = todayIso();

  const challengeDates = useMemo(
    () => new Set(Array.from({ length: state.challenge.length }, (_, i) => addDays(state.challenge.startDate, i))),
    [state.challenge.length, state.challenge.startDate]
  );

  return (
    <div className="space-y-4 pb-20 lg:pb-0">
      <Card title="Logs Calendar" subtitle="Completed days, misses and scores">
        <div className="mb-3 flex items-center justify-between">
          <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} className="rounded-lg border border-slate-700 px-3 py-1 text-xs">
            Prev
          </button>
          <p className="text-sm text-slate-200">{monthLabel}</p>
          <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} className="rounded-lg border border-slate-700 px-3 py-1 text-xs">
            Next
          </button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {cells.map((value, index) => {
            if (!value) return <div key={`blank-${index}`} className="h-10 rounded bg-slate-900/40" />;
            const date = toIsoLocal(new Date(viewDate.getFullYear(), viewDate.getMonth(), value));
            const day = state.dailyLogs[date];
            const inChallenge = challengeDates.has(date);
            let tone = "bg-slate-900/50 text-slate-400";
            if (day?.completed) tone = "bg-emerald-300/20 text-emerald-200";
            if (inChallenge && date < today && !day?.completed) tone = "bg-rose-300/15 text-rose-200";
            return (
              <div key={date} className={`flex h-10 items-center justify-center rounded text-xs ${tone} ${date === today ? "ring-1 ring-cyan-300" : ""}`}>
                {value}
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Recent Daily Logs">
        <div className="space-y-2">
          {Object.values(state.dailyLogs)
            .sort((a, b) => (a.date < b.date ? 1 : -1))
            .slice(0, 14)
            .map((day) => (
              <div key={day.date} className="flex items-center justify-between rounded-lg border border-slate-700/50 bg-slate-900/40 px-3 py-2 text-xs">
                <span className="text-slate-300">{day.date}</span>
                <span className={day.completed ? "text-emerald-200" : "text-rose-200"}>
                  {day.completed ? "Completed" : "Open"}
                </span>
                <span className="text-cyan-200">Score {day.score}</span>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
}
