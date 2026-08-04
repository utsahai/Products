export type SkillLevel = "mastered" | "learning" | "to_learn";

export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
}

export type JobStatus =
  | "Applied"
  | "HR Screen"
  | "Tech Round"
  | "PM Interview"
  | "Offer"
  | "Rejected";

export interface Job {
  id: string;
  company: string;
  role: string;
  dateApplied: string; // ISO date
  status: JobStatus;
  nextStep: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface AppState {
  checklist: ChecklistItem[];
  skills: Skill[];
  jobs: Job[];
}

export const JOB_STATUSES: JobStatus[] = [
  "Applied",
  "HR Screen",
  "Tech Round",
  "PM Interview",
  "Offer",
  "Rejected",
];

export const STATUS_META: Record<
  JobStatus,
  { label: string; dot: string; chip: string; group: "active" | "rejected" | "offer" }
> = {
  Applied: {
    label: "Applied",
    dot: "bg-sky-400",
    chip: "bg-sky-400/10 text-sky-300 border border-sky-400/20",
    group: "active",
  },
  "HR Screen": {
    label: "HR Screen",
    dot: "bg-violet-400",
    chip: "bg-violet-400/10 text-violet-300 border border-violet-400/20",
    group: "active",
  },
  "Tech Round": {
    label: "Tech Round",
    dot: "bg-amber-400",
    chip: "bg-amber-400/10 text-amber-300 border border-amber-400/20",
    group: "active",
  },
  "PM Interview": {
    label: "PM Interview",
    dot: "bg-brand-400",
    chip: "bg-brand-400/10 text-brand-300 border border-brand-400/20",
    group: "active",
  },
  Offer: {
    label: "Offer",
    dot: "bg-emerald-400",
    chip: "bg-emerald-400/10 text-emerald-300 border border-emerald-400/20",
    group: "offer",
  },
  Rejected: {
    label: "Rejected",
    dot: "bg-rose-400",
    chip: "bg-rose-400/10 text-rose-300 border border-rose-400/20",
    group: "rejected",
  },
};

export const DEFAULT_CHECKLIST: ChecklistItem[] = [
  { id: "resume", label: "Resume Updated", done: false },
  { id: "linkedin", label: "LinkedIn Updated", done: false },
  { id: "portfolio", label: "Portfolio Apps Built", done: false },
  { id: "mocks", label: "Mock Interviews Done", done: false },
];

export const DEFAULT_SKILLS: Skill[] = [
  { id: "s1", name: "Product Strategy", level: "to_learn" },
  { id: "s2", name: "Wireframing & UX", level: "to_learn" },
  { id: "s3", name: "A/B Testing", level: "learning" },
  { id: "s4", name: "Metrics & Analytics", level: "learning" },
  { id: "s5", name: "System Design for PMs", level: "to_learn" },
  { id: "s6", name: "User Research", level: "mastered" },
];

export const DEFAULT_JOBS: Job[] = [
  {
    id: "j1",
    company: "Stripe",
    role: "Senior PM, Payments",
    dateApplied: "2026-07-28",
    status: "PM Interview",
    nextStep: "Prep case study for Thursday",
  },
  {
    id: "j2",
    company: "Linear",
    role: "Product Manager",
    dateApplied: "2026-07-30",
    status: "HR Screen",
    nextStep: "Confirm screening call time",
  },
  {
    id: "j3",
    company: "Vercel",
    role: "Technical PM, DX",
    dateApplied: "2026-07-15",
    status: "Rejected",
    nextStep: "Request feedback",
  },
  {
    id: "j4",
    company: "Figma",
    role: "PM, Collaboration",
    dateApplied: "2026-08-01",
    status: "Applied",
    nextStep: "Send follow-up in 5 days",
  },
];

export const DEFAULT_STATE: AppState = {
  checklist: DEFAULT_CHECKLIST,
  skills: DEFAULT_SKILLS,
  jobs: DEFAULT_JOBS,
};
