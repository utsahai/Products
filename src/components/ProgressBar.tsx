import { cx } from "../utils/cx";

export function ProgressBar({
  value,
  className,
  size = "md",
}: {
  value: number; // 0..100
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const h = size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2";
  return (
    <div className={cx("w-full overflow-hidden rounded-full bg-ink-800", h, className)}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-300 transition-[width] duration-500 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
