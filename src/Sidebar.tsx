import { LayoutDashboard, GraduationCap, Briefcase, Command } from "lucide-react";
import { cx } from "./utils/cx";

export type ViewId = "dashboard" | "skills" | "tracker";

export const NAV: {
  id: ViewId;
  label: string;
  icon: typeof LayoutDashboard;
  description: string;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Accountability & metrics",
  },
  {
    id: "skills",
    label: "Skills Matrix",
    icon: GraduationCap,
    description: "Skill coverage",
  },
  {
    id: "tracker",
    label: "Job Tracker",
    icon: Briefcase,
    description: "Application pipeline",
  },
];

export function Sidebar({
  current,
  onNavigate,
}: {
  current: ViewId;
  onNavigate: (v: ViewId) => void;
}) {
  return (
    <aside className="flex h-full w-full flex-col gap-2 p-4 lg:w-72 lg:border-r lg:border-ink-800">
      <div className="flex items-center gap-2.5 px-2 py-3">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-ink-950 shadow-glow">
          <Command className="h-5 w-5" strokeWidth={2.5} />
        </div>
        <div className="leading-tight">
          <div className="text-sm font-semibold text-ink-100">
            Command Centre
          </div>
          <div className="text-xs text-ink-400">PM Job Hunt</div>
        </div>
      </div>

      <nav className="mt-2 flex flex-row gap-1.5 lg:mt-4 lg:flex-col">
        {NAV.map((item) => {
          const Icon = item.icon;
          const active = current === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cx(
                "group flex flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all lg:flex-none",
                active
                  ? "bg-ink-800 text-ink-100 shadow-card"
                  : "text-ink-300 hover:bg-ink-850 hover:text-ink-100"
              )}
            >
              <span
                className={cx(
                  "grid h-8 w-8 place-items-center rounded-lg transition-colors",
                  active
                    ? "bg-brand-500/15 text-brand-300"
                    : "bg-ink-800 text-ink-400 group-hover:text-ink-200"
                )}
              >
                <Icon className="h-4 w-4" strokeWidth={2.25} />
              </span>
              <span className="hidden flex-col lg:flex">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-xs text-ink-500">{item.description}</span>
              </span>
              <span className="text-sm font-medium lg:hidden">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto hidden rounded-xl border border-ink-800 bg-ink-900/60 p-3 lg:block">
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-brand-400 to-brand-700 text-xs font-semibold text-ink-950">
            JD
          </div>
          <div className="leading-tight">
            <div className="text-sm font-medium text-ink-100">Jordan Doe</div>
            <div className="text-xs text-ink-500">Mock session</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
