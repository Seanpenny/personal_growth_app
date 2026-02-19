import { Card } from "@/components/Card";
import { CategoryList } from "@/components/CategoryList";
import { useAppStore } from "@/store/AppStore";

export function GoalsPage() {
  const { state, dispatch, stats } = useAppStore();

  return (
    <div className="space-y-4 pb-20 lg:pb-0">
      <Card title="90-Day Challenge" subtitle="Choose non-negotiables and track stage progression.">
        <div className="mb-3 grid gap-2 sm:grid-cols-3">
          <button
            onClick={() => dispatch({ type: "SET_CHALLENGE_LENGTH", payload: 90 })}
            className={`rounded-lg px-3 py-2 text-sm ${state.challenge.length === 90 ? "bg-cyan-300/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}
          >
            90 Days
          </button>
          <button
            onClick={() => dispatch({ type: "SET_CHALLENGE_LENGTH", payload: 21 })}
            className={`rounded-lg px-3 py-2 text-sm ${state.challenge.length === 21 ? "bg-cyan-300/20 text-cyan-200" : "bg-slate-800 text-slate-400"}`}
          >
            21 Days
          </button>
          <div className="rounded-lg bg-slate-800 px-3 py-2 text-sm text-slate-300">Stage: {stats.stageTitle}</div>
        </div>
        <CategoryList
          categories={state.categories}
          activeItemIds={state.challenge.activeItemIds}
          onToggleItem={(itemId) => dispatch({ type: "TOGGLE_ACTIVE_ITEM", payload: { itemId } })}
        />
      </Card>

      <Card title="Year Goals" subtitle="Track end-of-year vision progress and milestone checklists.">
        <div className="space-y-3">
          {state.yearGoals.map((goal) => (
            <div key={goal.id} className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-100">{goal.title}</p>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={goal.progress}
                  onChange={(e) =>
                    dispatch({
                      type: "UPDATE_YEAR_GOAL_PROGRESS",
                      payload: { goalId: goal.id, progress: Math.max(0, Math.min(100, Number(e.target.value) || 0)) }
                    })
                  }
                  className="w-16 rounded border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                />
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${goal.progress}%` }} />
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {goal.checklist.map((label) => {
                  const checked = goal.checked.includes(label);
                  return (
                    <button
                      key={label}
                      onClick={() =>
                        dispatch({ type: "TOGGLE_YEAR_GOAL_CHECK", payload: { goalId: goal.id, label } })
                      }
                      className={`rounded-full border px-2 py-1 text-xs ${
                        checked
                          ? "border-emerald-300/40 bg-emerald-300/20 text-emerald-200"
                          : "border-slate-700 text-slate-400"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
