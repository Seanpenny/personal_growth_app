import { DailyItemLog, Item } from "@/models/types";

interface ItemToggleRowProps {
  item: Item;
  log?: DailyItemLog;
  locked: boolean;
  onStatusChange: (status: "done" | "not_done" | "used") => void;
  onFieldChange: (patch: Partial<DailyItemLog>) => void;
}

export function ItemToggleRow({ item, log, locked, onStatusChange, onFieldChange }: ItemToggleRowProps) {
  const status = log?.status ?? "pending";
  const positiveLabel = item.kind === "vice" ? "Avoided" : "Done";
  const negativeLabel = item.kind === "vice" ? "Used" : "Not Done";

  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-900/40 p-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-sm font-medium text-slate-100">{item.name}</p>
          <p className="text-xs text-slate-400">
            +{item.weight} pts {item.kind === "vice" ? ` / -${item.penalty} pts` : ""}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            disabled={locked}
            onClick={() => onStatusChange("done")}
            className={`rounded-lg px-3 py-1 text-xs ${status === "done" ? "bg-emerald-400/25 text-emerald-300" : "bg-slate-800 text-slate-300"} disabled:opacity-40`}
          >
            {positiveLabel}
          </button>
          <button
            disabled={locked}
            onClick={() => onStatusChange(item.kind === "vice" ? "used" : "not_done")}
            className={`rounded-lg px-3 py-1 text-xs ${status === "not_done" || status === "used" ? "bg-rose-400/20 text-rose-300" : "bg-slate-800 text-slate-300"} disabled:opacity-40`}
          >
            {negativeLabel}
          </button>
        </div>
      </div>

      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {item.trackDuration && (
          <input
            disabled={locked}
            type="number"
            min={0}
            value={log?.durationMinutes ?? ""}
            onChange={(e) => onFieldChange({ durationMinutes: Number(e.target.value) || 0 })}
            placeholder="Minutes"
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
          />
        )}
        {item.trackCount && (
          <input
            disabled={locked}
            type="number"
            min={0}
            value={log?.count ?? ""}
            onChange={(e) => onFieldChange({ count: Number(e.target.value) || 0 })}
            placeholder="Count"
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
          />
        )}
        {item.trackProgress && (
          <input
            disabled={locked}
            type="number"
            min={0}
            max={100}
            value={log?.progress ?? ""}
            onChange={(e) => onFieldChange({ progress: Number(e.target.value) || 0 })}
            placeholder="Progress %"
            className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
          />
        )}
      </div>

      <textarea
        disabled={locked}
        value={log?.note ?? ""}
        onChange={(e) => onFieldChange({ note: e.target.value })}
        placeholder="Quick note..."
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-100"
        rows={2}
      />
    </div>
  );
}
