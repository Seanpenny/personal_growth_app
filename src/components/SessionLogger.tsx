import { useState } from "react";
import { SessionLog } from "@/models/types";
import { todayIso } from "@/utils/date";

interface SessionLoggerProps {
  itemId: string;
  onSave: (session: SessionLog) => void;
}

export function SessionLogger({ itemId, onSave }: SessionLoggerProps) {
  const [durationMinutes, setDurationMinutes] = useState<number>(0);
  const [sets, setSets] = useState<number>(0);
  const [reps, setReps] = useState<number>(0);
  const [weightKg, setWeightKg] = useState<number>(0);
  const [outputNote, setOutputNote] = useState("");

  const save = () => {
    onSave({
      id: `session-${Date.now()}`,
      date: todayIso(),
      itemId,
      durationMinutes: durationMinutes || undefined,
      sets: sets || undefined,
      reps: reps || undefined,
      weightKg: weightKg || undefined,
      outputNote: outputNote || undefined
    });
    setDurationMinutes(0);
    setSets(0);
    setReps(0);
    setWeightKg(0);
    setOutputNote("");
  };

  return (
    <div className="rounded-xl border border-slate-700/50 bg-slate-900/40 p-3">
      <p className="mb-2 text-xs uppercase tracking-wide text-slate-400">Session Logger</p>
      <div className="grid gap-2 sm:grid-cols-4">
        <input type="number" min={0} value={durationMinutes || ""} onChange={(e) => setDurationMinutes(Number(e.target.value) || 0)} placeholder="Min" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
        <input type="number" min={0} value={sets || ""} onChange={(e) => setSets(Number(e.target.value) || 0)} placeholder="Sets" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
        <input type="number" min={0} value={reps || ""} onChange={(e) => setReps(Number(e.target.value) || 0)} placeholder="Reps" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
        <input type="number" min={0} value={weightKg || ""} onChange={(e) => setWeightKg(Number(e.target.value) || 0)} placeholder="Kg" className="rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
      </div>
      <textarea value={outputNote} onChange={(e) => setOutputNote(e.target.value)} placeholder="What shipped / drill focus..." rows={2} className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs" />
      <button onClick={save} className="mt-2 rounded-lg bg-emerald-400/20 px-3 py-1 text-xs text-emerald-300">
        Save Session
      </button>
    </div>
  );
}
