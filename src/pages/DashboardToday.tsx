import { useMemo, useState } from "react";
import { Card } from "@/components/Card";
import { ItemToggleRow } from "@/components/ItemToggleRow";
import { SessionLogger } from "@/components/SessionLogger";
import { TransformationVideo } from "@/components/TransformationVideo";
import { useAppStore } from "@/store/AppStore";
import { todayIso } from "@/utils/date";

export function DashboardToday() {
  const { state, dispatch, stats, activeItems } = useAppStore();
  const today = todayIso();
  const dayLog = state.dailyLogs[today];
  const isLocked = !!dayLog?.completed && !state.challenge.allowEditsAfterComplete;
  const [showToast, setShowToast] = useState(false);

  const doneCount = useMemo(() => {
    if (!dayLog) return 0;
    return Object.values(dayLog.itemLogs).filter((log) => log.status === "done").length;
  }, [dayLog]);

  const completeDay = () => {
    dispatch({ type: "COMPLETE_DAY", payload: { date: today } });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 1800);
  };

  return (
    <div className="space-y-4 pb-20 lg:pb-0">
      <Card
        title={stats.dayLabel}
        subtitle="Today Funnel"
        rightSlot={<span className="rounded-full bg-cyan-300/20 px-3 py-1 text-xs text-cyan-200">Streak {stats.currentStreak}</span>}
      >
        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          <Stat label="Progress" value={`${stats.progressPercent}%`} />
          <Stat label="Daily Score" value={`${stats.dailyScore}`} />
          <Stat label="Weekly Score" value={`${stats.weeklyScore}`} />
          <Stat label="Completion" value={`${stats.completionRate}%`} />
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[2fr,3fr]">
        <div className="space-y-4">
          <Card
            title="Daily Items"
            subtitle="Mark Done / Not Done (or Avoided / Used for vices), then complete day."
            rightSlot={
              isLocked ? (
                <span className="rounded-lg bg-rose-400/15 px-2 py-1 text-xs text-rose-200">Locked</span>
              ) : null
            }
          >
            <div className="space-y-2">
              {activeItems.map((entry) => (
                <ItemToggleRow
                  key={entry.item.id}
                  item={entry.item}
                  log={dayLog?.itemLogs[entry.item.id]}
                  locked={isLocked}
                  onStatusChange={(status) =>
                    dispatch({
                      type: "UPDATE_ITEM_LOG",
                      payload: { date: today, itemId: entry.item.id, patch: { status } }
                    })
                  }
                  onFieldChange={(patch) =>
                    dispatch({
                      type: "UPDATE_ITEM_LOG",
                      payload: { date: today, itemId: entry.item.id, patch }
                    })
                  }
                />
              ))}
            </div>
            <button
              onClick={completeDay}
              disabled={isLocked || !activeItems.length}
              className="mt-3 w-full rounded-xl bg-cyan-400/25 px-4 py-2 text-sm text-cyan-100 disabled:opacity-40"
            >
              Complete Day
            </button>
            {showToast && <p className="mt-2 text-xs text-emerald-300">Badge unlocked: day completed.</p>}
          </Card>

          <Card title="Session Tracking" subtitle="Log focused sessions for training and project outputs.">
            <div className="space-y-2">
              {activeItems.slice(0, 3).map((entry) => (
                <SessionLogger
                  key={`session-${entry.item.id}`}
                  itemId={entry.item.id}
                  onSave={(session) => dispatch({ type: "ADD_SESSION", payload: session })}
                />
              ))}
            </div>
          </Card>
        </div>

        <TransformationVideo progressPercent={stats.progressPercent} stageTitle={stats.stageTitle} />
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-900/45 p-3 text-center">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-lg font-semibold text-slate-100">{value}</p>
    </div>
  );
}
