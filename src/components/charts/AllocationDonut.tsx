"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { STOCK_STROKE } from "@/constants/stock-colors";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

type AllocationDonutProps = {
  items: AllocationItem[];
  selected?: string | null;
  onSelect?: (label: string | null) => void;
  children?: ReactNode;
};

const R = 42;
const C = 2 * Math.PI * R;
const STROKE = 9;
// Round caps paint half the stroke past each end, so trim a full stroke plus clear air.
const TRIM = STROKE + 3.5;

function toArcs(items: AllocationItem[]) {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  const lengths = items.map((it) => (it.weight / total) * C);
  return items.map((it, i) => {
    const dash = Math.max(1.5, lengths[i] - TRIM);
    const start = lengths.slice(0, i).reduce((sum, l) => sum + l, 0);
    return { key: it.label, color: colorAt(i, it.color), dash, offset: start + (lengths[i] - dash) / 2 };
  });
}

// Ring of rounded slices with clear gaps; click a slice to focus it, again to clear. Children sit in the hole.
export function AllocationDonut({ items, selected = null, onSelect, children }: AllocationDonutProps) {
  const arcs = toArcs(items);
  return (
    <div className="relative size-36 flex-none">
      <svg viewBox="0 0 100 100" aria-hidden className="size-full -rotate-90">
        {arcs.map((a) => {
          const active = a.key === selected;
          return (
            <circle
              key={a.key}
              cx="50"
              cy="50"
              r={R}
              fill="none"
              strokeWidth={active ? STROKE + 2.5 : STROKE}
              strokeLinecap="round"
              strokeDasharray={`${a.dash} ${C}`}
              strokeDashoffset={-a.offset}
              onClick={onSelect ? () => onSelect(active ? null : a.key) : undefined}
              className={cn("donut-arc transition-[opacity,stroke-width] duration-200", STOCK_STROKE[a.color], onSelect && "cursor-pointer", selected && !active && "opacity-25")}
            />
          );
        })}
      </svg>
      {children ? <div className="donut-label pointer-events-none absolute inset-0 grid place-items-center text-center">{children}</div> : null}
    </div>
  );
}
