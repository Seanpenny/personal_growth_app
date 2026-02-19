import { NavTab } from "@/models/types";

interface AppNavProps {
  tab: NavTab;
  onChange: (tab: NavTab) => void;
}

const tabs: Array<{ key: NavTab; label: string }> = [
  { key: "dashboard", label: "Dashboard" },
  { key: "goals", label: "Goals" },
  { key: "logs", label: "Logs" },
  { key: "analytics", label: "Analytics" },
  { key: "settings", label: "Settings" }
];

export function SidebarNav({ tab, onChange }: AppNavProps) {
  return (
    <aside className="hidden w-72 shrink-0 rounded-2xl border border-slate-700/50 bg-slate-900/55 p-4 lg:block">
      <p className="mb-5 text-lg font-bold text-cyan-200">Reinvention Wheel</p>
      <div className="space-y-2">
        {tabs.map((entry) => (
          <button
            key={entry.key}
            onClick={() => onChange(entry.key)}
            className={`w-full rounded-xl px-3 py-2 text-left text-sm ${
              tab === entry.key ? "bg-cyan-300/20 text-cyan-200" : "text-slate-400 hover:bg-slate-800"
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>
    </aside>
  );
}

export function MobileNav({ tab, onChange }: AppNavProps) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-700 bg-slate-950/95 px-1 pb-[calc(env(safe-area-inset-bottom,0px)+4px)] pt-1 lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((entry) => (
          <button
            key={entry.key}
            onClick={() => onChange(entry.key)}
            className={`rounded-lg py-2 text-[11px] ${
              tab === entry.key ? "bg-cyan-300/20 text-cyan-200" : "text-slate-400"
            }`}
          >
            {entry.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
