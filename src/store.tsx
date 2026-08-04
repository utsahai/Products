import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  AppState,
  ChecklistItem,
  DEFAULT_STATE,
  Job,
  JobStatus,
  Skill,
  SkillLevel,
} from "./types";

interface Store extends AppState {
  toggleChecklist: (id: string) => void;
  addSkill: (name: string, level: SkillLevel) => void;
  moveSkill: (id: string, level: SkillLevel) => void;
  removeSkill: (id: string) => void;
  addJob: (job: Omit<Job, "id">) => void;
  updateJob: (id: string, patch: Partial<Job>) => void;
  removeJob: (id: string) => void;
  setJobStatus: (id: string, status: JobStatus) => void;
  resetAll: () => void;
}

const StoreContext = createContext<Store | null>(null);

const uid = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useLocalStorage<AppState>(
    "jhcc:state:v1",
    DEFAULT_STATE
  );

  const toggleChecklist = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        checklist: s.checklist.map((c: ChecklistItem) =>
          c.id === id ? { ...c, done: !c.done } : c
        ),
      })),
    [setState]
  );

  const addSkill = useCallback(
    (name: string, level: SkillLevel) =>
      setState((s) => ({
        ...s,
        skills: [...s.skills, { id: uid(), name, level }],
      })),
    [setState]
  );

  const moveSkill = useCallback(
    (id: string, level: SkillLevel) =>
      setState((s) => ({
        ...s,
        skills: s.skills.map((sk: Skill) =>
          sk.id === id ? { ...sk, level } : sk
        ),
      })),
    [setState]
  );

  const removeSkill = useCallback(
    (id: string) =>
      setState((s) => ({
        ...s,
        skills: s.skills.filter((sk: Skill) => sk.id !== id),
      })),
    [setState]
  );

  const addJob = useCallback(
    (job: Omit<Job, "id">) =>
      setState((s) => ({ ...s, jobs: [...s.jobs, { ...job, id: uid() }] })),
    [setState]
  );

  const updateJob = useCallback(
    (id: string, patch: Partial<Job>) =>
      setState((s) => ({
        ...s,
        jobs: s.jobs.map((j: Job) => (j.id === id ? { ...j, ...patch } : j)),
      })),
    [setState]
  );

  const removeJob = useCallback(
    (id: string) =>
      setState((s) => ({ ...s, jobs: s.jobs.filter((j: Job) => j.id !== id) })),
    [setState]
  );

  const setJobStatus = useCallback(
    (id: string, status: JobStatus) =>
      setState((s) => ({
        ...s,
        jobs: s.jobs.map((j: Job) => (j.id === id ? { ...j, status } : j)),
      })),
    [setState]
  );

  const resetAll = useCallback(
    () => setState(DEFAULT_STATE),
    [setState]
  );

  const value = useMemo<Store>(
    () => ({
      ...state,
      toggleChecklist,
      addSkill,
      moveSkill,
      removeSkill,
      addJob,
      updateJob,
      removeJob,
      setJobStatus,
      resetAll,
    }),
    [
      state,
      toggleChecklist,
      addSkill,
      moveSkill,
      removeSkill,
      addJob,
      updateJob,
      removeJob,
      setJobStatus,
      resetAll,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
