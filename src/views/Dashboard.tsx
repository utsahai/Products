import { useMemo } from "react";
import { CircleCheck as CheckCircle2, Circle, TrendingUp, Send, Users, Circle as XCircle, ArrowRight, Sparkles } from "lucide-react";
import { useStore } from "../store";
import { ProgressBar } from "../components/ProgressBar";
import { ViewId } from "../Sidebar";
import { STATUS_META } from "../types";
import { cx } from "../utils/cx";

export function Dashboard({ onNavigate }: { onNavigate: (v: ViewId) => void }) {
  const { checklist, jobs, toggleChecklist } = useStore();

  const readiness = useMemo(() => {
    const done = checklist.filter((c) => c.done).length;
    return checklist.length ? (done / checklist.length) * 100 : 0;
  }, [checklist]);

  const stats = useMemo(() => {
    const applied = jobs.filter((j) => j.status === "Applied").length;
    const interviewing = jobs.filter((j) =>
      ["HR Screen", "Tech Round", "PM Interview"].includes(j.status)
    ).length;
    const rejected = jobs.filter((j) => j.status === "Rejected").length;
    const offers = jobs.filter((j) => j.status === "Offer").length;
    return { applied, interviewing, rejected, offers, total: jobs.length };
  }, [jobs]);

  const upcoming = useMemo(
    () =>
      [...jobs]
        .filter((j) => j.status !== "Rejected" && j.status !== "Offer")
        .sort((a, b) => a.dateApplied.localeCompare(b.dateApplied))
        .slice(0, 4),
    [jobs]
  );

  const readinessLabel =
    readiness >= 75
      ? "Interview-ready"
      : readiness >= 50
      ? "Getting close"
      : "Early days";

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
      <Header />

      {/* Readiness hero */}
      <section className="card mt-6 overflow-hidden">
        <div className="grid gap-6 p-6 sm:grid-cols-[1.2fr_1fr] sm:p-7">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-brand-300">
              <Sparkles className="h-3.5 w-3.5" />
              PM Job Readiness
            </div>
            <div className="mt-2 flex items-end gap-3">
              <span className="text-5xl font-semibold tracking-tight text-ink-50 tabular-nums">
                {Math.round(readiness)}%
              </span>
              <span className="mb-1.5 text-sm text-ink-400">
                {readinessLabel}
              </span>
            </div>
            <ProgressBar value={readiness} size="lg" className="mt-4" />
            <p className="mt-3 text-sm text-ink-400">
              Complete the accountability checklist below to raise your
              readiness score.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 self-center">
            <Stat
              icon={Send}
              label="Applied"
              value={stats.applied}
              tone="sky"
            />
            <Stat
              icon={Users}
              label="Interviewing"
              value={stats.interviewing}
              tone="brand"
            />
            <Stat
              icon={TrendingUp}
              label="Offers"
              value={stats.offers}
              tone="emerald"
            />
            <Stat
              icon={XCircle}
              label="Rejected"
              value={stats.rejected}
              tone="rose"
            />
          </div>
        </div>
      </section>

      {/* Checklist + Upcoming */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-100">
              Accountability Checklist
            </h2>
            <span className="text-xs text-ink-500">
              {checklist.filter((c) => c.done).length}/{checklist.length} done
            </span>
          </div>
          <ul className="mt-4 space-y-2">
            {checklist.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => toggleChecklist(item.id)}
                  className={cx(
                    "group flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all",
                    item.done
                      ? "border-brand-500/30 bg-brand-500/5"
                      : "border-ink-800 bg-ink-850 hover:border-ink-700"
                  )}
                >
                  {item.done ? (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-400" />
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-ink-600 group-hover:text-ink-400" />
                  )}
                  <span
                    className={cx(
                      "text-sm transition-colors",
                      item.done
                        ? "text-ink-200"
                        : "text-ink-300 group-hover:text-ink-100"
                    )}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="card p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-ink-100">
              Needs Follow-up
            </h2>
            <button
              onClick={() => onNavigate("tracker")}
              className="btn-ghost text-xs"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {upcoming.length === 0 ? (
            <div className="mt-4 rounded-xl border border-dashed border-ink-700 p-6 text-center text-sm text-ink-500">
              No active applications. Add one in the Job Tracker.
            </div>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {upcoming.map((j) => {
                const meta = STATUS_META[j.status];
                return (
                  <li
                    key={j.id}
                    className="flex items-center gap-3 rounded-xl border border-ink-800 bg-ink-850 px-3.5 py-3"
                  >
                    <div className="grid h-9 w-9 place-items-center rounded-lg bg-ink-800 text-xs font-semibold text-ink-200">
                      {initials(j.company)}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-ink-100">
                        {j.company}
                      </div>
                      <div className="truncate text-xs text-ink-400">
                        {j.nextStep || "No next step set"}
                      </div>
                    </div>
                    <span className={cx("chip shrink-0", meta.chip)}>
                      <span className={cx("h-1.5 w-1.5 rounded-full", meta.dot)} />
                      {meta.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-ink-50">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Your PM job search at a glance — stay accountable, stay moving.
        </p>
      </div>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Send;
  label: string;
  value: number;
  tone: "sky" | "brand" | "emerald" | "rose";
}) {
  const tones: Record<string, string> = {
    sky: "text-sky-300 bg-sky-400/10",
    brand: "text-brand-300 bg-brand-400/10",
    emerald: "text-emerald-300 bg-emerald-400/10",
    rose: "text-rose-300 bg-rose-400/10",
  };
  return (
    <div className="rounded-xl border border-ink-800 bg-ink-850 p-3.5">
      <div className={cx("grid h-8 w-8 place-items-center rounded-lg", tones[tone])}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="mt-2.5 text-2xl font-semibold tabular-nums text-ink-50">
        {value}
      </div>
      <div className="text-xs text-ink-400">{label}</div>
    </div>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}
