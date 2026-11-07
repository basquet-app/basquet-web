import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { STOCK_STROKE } from "@/constants/stock-colors";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

type AllocationDonutProps = {
  items: AllocationItem[];
  children?: ReactNode;
};

const R = 42;
const C = 2 * Math.PI * R;
const GAP = 2.5;

function toArcs(items: AllocationItem[]) {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  const lengths = items.map((it) => (it.weight / total) * C);
  return items.map((it, i) => ({
    key: it.label,
    color: colorAt(i, it.color),
    dash: Math.max(0, lengths[i] - GAP),
    offset: lengths.slice(0, i).reduce((sum, l) => sum + l, 0),
  }));
}

// Ring of weighted arcs with a small gap between each; slices draw in once on load, children sit in the hole.
export function AllocationDonut({ items, children }: AllocationDonutProps) {
  const arcs = toArcs(items);
  return (
    <div className="relative size-36 flex-none">
      <svg viewBox="0 0 100 100" aria-hidden className="size-full -rotate-90">
        {arcs.map((a) => (
          <circle key={a.key} cx="50" cy="50" r={R} fill="none" strokeWidth="11" strokeDasharray={`${a.dash} ${C}`} strokeDashoffset={-a.offset} className={cn("donut-arc", STOCK_STROKE[a.color])} />
        ))}
      </svg>
      {children ? <div className="donut-label absolute inset-0 grid place-items-center text-center">{children}</div> : null}
    </div>
  );
}
