import { useEffect, useState } from "react";
import { MobileNav, SidebarNav } from "@/components/AppNav";
import { SplashScreen } from "@/components/SplashScreen";
import { NavTab } from "@/models/types";
import { AnalyticsPage } from "@/pages/AnalyticsPage";
import { DashboardToday } from "@/pages/DashboardToday";
import { GoalsPage } from "@/pages/GoalsPage";
import { LogsPage } from "@/pages/LogsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { useAppStore } from "@/store/AppStore";

function renderTab(tab: NavTab) {
  if (tab === "goals") return <GoalsPage />;
  if (tab === "logs") return <LogsPage />;
  if (tab === "analytics") return <AnalyticsPage />;
  if (tab === "settings") return <SettingsPage />;
  return <DashboardToday />;
}

export default function App() {
  const { hydrated } = useAppStore();
  const [tab, setTab] = useState<NavTab>("dashboard");
  const [bootSplash, setBootSplash] = useState(true);
  const [switchSplash, setSwitchSplash] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setBootSplash(false), 5000);
    return () => window.clearTimeout(id);
  }, []);

  const onTabChange = (next: NavTab) => {
    setSwitchSplash(true);
    window.setTimeout(() => {
      setTab(next);
      setSwitchSplash(false);
    }, 220);
  };

  if (!hydrated || bootSplash) return <SplashScreen />;

  return (
    <div className="app-shell min-h-[100dvh] bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.14),_transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(14,116,144,0.1),_transparent_22%),linear-gradient(160deg,#06142b_0%,#020617_55%,#0b1020_100%)] px-3 py-3 text-slate-100 sm:px-4 sm:py-4 lg:px-6 lg:py-6">
      <div className="mx-auto flex w-full max-w-7xl gap-4">
        <SidebarNav tab={tab} onChange={onTabChange} />
        <main className="w-full">{renderTab(tab)}</main>
      </div>
      <MobileNav tab={tab} onChange={onTabChange} />
      {switchSplash && <SplashScreen compact />}
    </div>
  );
}
