import { Card } from "@/components/Card";
import { useAppStore } from "@/store/AppStore";
import { addDays, todayIso } from "@/utils/date";

function sumScores(logs: Record<string, { score: number }>, dates: string[]) {
  return dates.reduce((acc, date) => acc + (logs[date]?.score ?? 0), 0);
}

export function AnalyticsPage() {
  const { state, stats } = useAppStore();
  const today = todayIso();

  const weekDates = Array.from({ length: 7 }, (_, i) => addDays(today, -i)).reverse();
  const monthDates = Array.from({ length: 30 }, (_, i) => addDays(today, -i)).reverse();
  const weekScore = sumScores(state.dailyLogs, weekDates);
  const monthScore = sumScores(state.dailyLogs, monthDates);
  const deepWorkMinutes = state.sessions
    .filter((session) => ["ship-output", "project-progress", "course-progress", "study-block"].includes(session.itemId))
    .reduce((acc, session) => acc + (session.durationMinutes ?? 0), 0);
  const trainingSessions = state.sessions.filter((session) =>
    ["bench-pr", "split-session", "soccer-session", "swim-session", "stamina-minutes"].includes(session.itemId)
  ).length;
  const avoidedViceDays = weekDates.reduce((acc, date) => {
    const logs = state.dailyLogs[date]?.itemLogs ?? {};
    const avoidedCount = Object.values(logs).filter((log) => log.status === "done").length;
    return acc + avoidedCount;
  }, 0);

  return (
    <div className="space-y-4 pb-20 lg:pb-0">
      <Card title="Weekly / Monthly / Year Analytics" subtitle="All local-first computed metrics">
        <div className="grid gap-3 md:grid-cols-3">
          <Metric label="Weekly Score" value={`${weekScore}`} />
          <Metric label="Monthly Score" value={`${monthScore}`} />
          <Metric label="Current Streak" value={`${stats.currentStreak}`} />
          <Metric label="Deep Work Minutes" value={`${deepWorkMinutes}`} />
          <Metric label="Training Sessions" value={`${trainingSessions}`} />
          <Metric label="Vices Avoided (week)" value={`${avoidedViceDays}`} />
        </div>
      </Card>

      <Card title="Weekly Trend">
        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date) => {
            const score = state.dailyLogs[date]?.score ?? 0;
            const height = Math.max(8, Math.min(100, Math.abs(score)));
            return (
              <div key={date} className="text-center">
                <div className="mx-auto flex h-28 w-8 items-end rounded bg-slate-900/60 p-1">
                  <div
                    className={`w-full rounded ${score >= 0 ? "bg-cyan-400/70" : "bg-rose-400/70"}`}
                    style={{ height: `${height}%` }}
                  />
                </div>
                <p className="mt-1 text-[10px] text-slate-400">{date.slice(5)}</p>
              </div>
            );
          })}
        </div>
      </Card>

      <Card title="Year Goal Progress">
        <div className="space-y-2">
          {state.yearGoals.map((goal) => (
            <div key={goal.id} className="rounded-lg bg-slate-900/40 p-2">
              <div className="mb-1 flex justify-between text-xs text-slate-300">
                <span>{goal.title}</span>
                <span>{goal.progress}%</span>
              </div>
              <div className="h-2 rounded bg-slate-800">
                <div className="h-full rounded bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${goal.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-900/45 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-lg font-semibold text-slate-100">{value}</p>
    </div>
  );
}
