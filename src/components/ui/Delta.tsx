import { cn } from "@/lib/cn";
import { direction, formatPct } from "@/lib/format";

type DeltaProps = {
  value: number;
  period?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZES = { sm: "text-small", md: "text-body", lg: "text-section" };
const ARROWS = { up: "↑", down: "↓", flat: "–" };
const WORDS = { up: "Up", down: "Down", flat: "Unchanged" };
const COLORS = { up: "text-up", down: "text-down", flat: "text-ink-2" };

export function Delta({ value, period, size = "md", className }: DeltaProps) {
  const dir = direction(value);
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-0.75 font-semibold tabular-nums whitespace-nowrap",
        SIZES[size],
        COLORS[dir],
        className,
      )}
    >
      <span className="sr-only">{`${WORDS[dir]} ${Math.abs(value).toFixed(2)}%${period ? `, ${period}` : ""}`}</span>
      <span aria-hidden>{ARROWS[dir]}</span>
      <span aria-hidden>{formatPct(value)}</span>
      {period ? <span aria-hidden className="ml-1 font-medium text-ink-2">{period}</span> : null}
    </span>
  );
}
