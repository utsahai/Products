import { useMemo, useState } from "react";
import { Plus, Trash2, GripVertical, GraduationCap } from "lucide-react";
import { useStore } from "../store";
import { SkillLevel } from "../types";
import { cx } from "../utils/cx";

const COLUMNS: { id: SkillLevel; title: string; accent: string; dot: string }[] = [
  { id: "to_learn", title: "To Learn", accent: "text-ink-300", dot: "bg-ink-500" },
  { id: "learning", title: "Learning", accent: "text-amber-300", dot: "bg-amber-400" },
  { id: "mastered", title: "Mastered", accent: "text-emerald-300", dot: "bg-emerald-400" },
];

export function SkillsMatrix() {
  const { skills, addSkill, moveSkill, removeSkill } = useStore();
  const [newName, setNewName] = useState("");
  const [newLevel, setNewLevel] = useState<SkillLevel>("to_learn");
  const [dragId, setDragId] = useState<string | null>(null);
  const [overCol, setOverCol] = useState<SkillLevel | null>(null);

  const grouped = useMemo(() => {
    const g: Record<SkillLevel, typeof skills> = {
      to_learn: [],
      learning: [],
      mastered: [],
    };
    for (const s of skills) g[s.level].push(s);
    return g;
  }, [skills]);

  const onDragStart = (id: string) => setDragId(id);
  const onDragEnd = () => {
    setDragId(null);
    setOverCol(null);
  };
  const onDrop = (level: SkillLevel) => {
    if (dragId) moveSkill(dragId, level);
    setDragId(null);
    setOverCol(null);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    addSkill(name, newLevel);
    setNewName("");
    setNewLevel("to_learn");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-8">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-ink-50">
            Skills Matrix
          </h1>
          <p className="mt-1 text-sm text-ink-400">
            Map your backend experience to product leadership. Drag cards across
            columns as you grow.
          </p>
        </div>
        <form onSubmit={submit} className="flex items-center gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Add a skill…"
            className="input w-44 sm:w-56"
          />
          <select
            value={newLevel}
            onChange={(e) => setNewLevel(e.target.value as SkillLevel)}
            className="input w-32"
          >
            <option value="to_learn">To Learn</option>
            <option value="learning">Learning</option>
            <option value="mastered">Mastered</option>
          </select>
          <button type="submit" className="btn-primary">
            <Plus className="h-4 w-4" /> Add
          </button>
        </form>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {COLUMNS.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => {
              e.preventDefault();
              setOverCol(col.id);
            }}
            onDragLeave={(e) => {
              if (e.currentTarget === e.target) setOverCol(null);
            }}
            onDrop={() => onDrop(col.id)}
            className={cx(
              "card flex flex-col p-4 transition-all",
              overCol === col.id && dragId && "drag-over"
            )}
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className={cx("h-2 w-2 rounded-full", col.dot)} />
                <h2 className={cx("text-sm font-semibold", col.accent)}>
                  {col.title}
                </h2>
              </div>
              <span className="text-xs text-ink-500">
                {grouped[col.id].length}
              </span>
            </div>

            <div className="flex-1 space-y-2">
              {grouped[col.id].length === 0 && (
                <div className="rounded-xl border border-dashed border-ink-700 px-3 py-8 text-center text-xs text-ink-500">
                  Drag skills here
                </div>
              )}
              {grouped[col.id].map((skill) => (
                <div
                  key={skill.id}
                  draggable
                  onDragStart={() => onDragStart(skill.id)}
                  onDragEnd={onDragEnd}
                  className={cx(
                    "group flex items-center gap-2 rounded-xl border border-ink-800 bg-ink-850 px-3 py-2.5 transition-all hover:border-ink-700 hover:bg-ink-800",
                    dragId === skill.id && "dragging"
                  )}
                >
                  <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-ink-600 group-hover:text-ink-400" />
                  <span className="flex-1 text-sm text-ink-100">
                    {skill.name}
                  </span>
                  <button
                    onClick={() => removeSkill(skill.id)}
                    className="rounded-md p-1 text-ink-600 opacity-0 transition hover:bg-ink-700 hover:text-rose-300 group-hover:opacity-100"
                    aria-label={`Remove ${skill.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-2 text-xs text-ink-500">
        <GraduationCap className="h-3.5 w-3.5" />
        Tip: drag a card from one column to another to update its status. Changes
        save automatically.
      </div>
    </div>
  );
}
