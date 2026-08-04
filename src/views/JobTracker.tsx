import { useMemo, useState } from "react";
import { Plus, Trash2, Briefcase, ChevronDown, Search } from "lucide-react";
import { useStore } from "../store";
import { JOB_STATUSES, JobStatus, STATUS_META } from "../types";
import { Modal } from "../components/Modal";
import { cx } from "../utils/cx";

export function JobTracker() {
  const { jobs, addJob, setJobStatus, removeJob } = useStore();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<JobStatus | "All">("All");

  const filtered = useMemo(() => {
    return jobs
      .filter((j) => (filter === "All" ? true : j.status === filter))
      .filter(
        (j) =>
          !query ||
          j.company.toLowerCase().includes(query.toLowerCase()) ||
          j.role.toLowerCase().includes(query.toLowerCase())
      )
      .sort((a, b) => b.dateApplied.localeCompare(a.dateApplied));
  }, [jobs, query, filter]);

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-50">
            Job Tracker
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Your application pipeline. Never miss a follow-up.
          </p>
        </div>
        <button onClick={() => setOpen(true)} className="btn-primary">
          <Plus className="h-4 w-4" /> Add Job
        </button>
      </div>

      {/* Toolbar */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search company or role…"
            className="input pl-9"
          />
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          <FilterChip active={filter === "All"} onClick={() => setFilter("All")}>
            All
          </FilterChip>
          {JOB_STATUSES.map((s) => (
            <FilterChip
              key={s}
              active={filter === s}
              onClick={() => setFilter(s)}
            >
              {s}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="card mt-5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-ink-800 text-xs uppercase tracking-wider text-ink-500">
                <th className="px-5 py-3 font-medium">Company</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Applied</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Next Step</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-ink-500">
                      <Briefcase className="h-8 w-8" />
                      <p className="text-sm">No applications yet.</p>
                      <button
                        onClick={() => setOpen(true)}
                        className="btn-outline mt-1 text-xs"
                      >
                        <Plus className="h-3.5 w-3.5" /> Add your first job
                      </button>
                    </div>
                  </td>
                </tr>
              )}
              {filtered.map((j) => (
                  <tr
                    key={j.id}
                    className="group border-b border-ink-800/60 transition-colors hover:bg-ink-850/50"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="grid h-8 w-8 place-items-center rounded-lg bg-ink-800 text-xs font-semibold text-ink-200">
                          {initials(j.company)}
                        </div>
                        <span className="text-sm font-medium text-ink-100">
                          {j.company}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-300">
                      {j.role}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-400 tabular-nums">
                      {formatDate(j.dateApplied)}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusSelect
                        value={j.status}
                        onChange={(s) => setJobStatus(j.id, s)}
                      />
                    </td>
                    <td className="px-5 py-3.5 text-sm text-ink-300">
                      {j.nextStep || (
                        <span className="text-ink-600">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => removeJob(j.id)}
                        className="rounded-md p-1.5 text-ink-600 opacity-0 transition hover:bg-ink-700 hover:text-rose-300 group-hover:opacity-100"
                        aria-label={`Delete ${j.company}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
          </table>
        </div>
      </div>

      <AddJobModal open={open} onClose={() => setOpen(false)} onAdd={addJob} />
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cx(
        "shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
        active
          ? "bg-brand-500 text-ink-950"
          : "bg-ink-850 text-ink-300 hover:bg-ink-800 hover:text-ink-100"
      )}
    >
      {children}
    </button>
  );
}

function StatusSelect({
  value,
  onChange,
}: {
  value: JobStatus;
  onChange: (s: JobStatus) => void;
}) {
  const meta = STATUS_META[value];
  return (
    <div className="relative inline-flex">
      <span className={cx("chip pr-1.5", meta.chip)}>
        <span className={cx("h-1.5 w-1.5 rounded-full", meta.dot)} />
        {meta.label}
        <ChevronDown className="h-3 w-3 opacity-60" />
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as JobStatus)}
        className="absolute inset-0 cursor-pointer opacity-0"
        aria-label="Change status"
      >
        {JOB_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}

function AddJobModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (j: {
    company: string;
    role: string;
    dateApplied: string;
    status: JobStatus;
    nextStep: string;
  }) => void;
}) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [dateApplied, setDateApplied] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [status, setStatus] = useState<JobStatus>("Applied");
  const [nextStep, setNextStep] = useState("");

  const reset = () => {
    setCompany("");
    setRole("");
    setDateApplied(new Date().toISOString().slice(0, 10));
    setStatus("Applied");
    setNextStep("");
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    onAdd({
      company: company.trim(),
      role: role.trim(),
      dateApplied,
      status,
      nextStep: nextStep.trim(),
    });
    reset();
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Add Job Application"
      subtitle="Track a new role in your pipeline"
      footer={
        <>
          <button onClick={onClose} className="btn-ghost">
            Cancel
          </button>
          <button
            onClick={submit}
            disabled={!company.trim() || !role.trim()}
            className="btn-primary"
          >
            <Plus className="h-4 w-4" /> Add Job
          </button>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Company</label>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Stripe"
              className="input"
              autoFocus
            />
          </div>
          <div>
            <label className="label">Role</label>
            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Senior PM, Payments"
              className="input"
            />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label">Date Applied</label>
            <input
              type="date"
              value={dateApplied}
              onChange={(e) => setDateApplied(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="label">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as JobStatus)}
              className="input"
            >
              {JOB_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="label">Next Action Step</label>
          <input
            value={nextStep}
            onChange={(e) => setNextStep(e.target.value)}
            placeholder="e.g. Send follow-up email"
            className="input"
          />
        </div>
      </form>
    </Modal>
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

function formatDate(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
