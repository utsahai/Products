import { useEffect, useState } from "react";
import { Sidebar, ViewId, NAV } from "./Sidebar";
import { StoreProvider } from "./store";
import { Dashboard } from "./views/Dashboard";
import { SkillsMatrix } from "./views/SkillsMatrix";
import { JobTracker } from "./views/JobTracker";

export default function App() {
  const [view, setView] = useState<ViewId>(() => {
    const h = window.location.hash.replace("#", "");
    return (NAV.find((n) => n.id === h)?.id ?? "dashboard") as ViewId;
  });

  useEffect(() => {
    window.location.hash = view;
  }, [view]);

  return (
    <StoreProvider>
      <div className="flex h-full min-h-0 flex-col lg:flex-row">
        <Sidebar current={view} onNavigate={setView} />
        <main className="min-h-0 flex-1 overflow-y-auto">
          {view === "dashboard" && <Dashboard onNavigate={setView} />}
          {view === "skills" && <SkillsMatrix />}
          {view === "tracker" && <JobTracker />}
        </main>
      </div>
    </StoreProvider>
  );
}
