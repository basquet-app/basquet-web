import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

type AllocationBarProps = {
  items: AllocationItem[];
  legend?: boolean;
  className?: string;
};

export function AllocationBar({ items, legend = true, className }: AllocationBarProps) {
  const total = items.reduce((sum, it) => sum + it.weight, 0) || 1;
  const pct = (it: AllocationItem) => {
    const p = (it.weight / total) * 100;
    return `${p.toFixed(p < 10 ? 1 : 0)}%`;
  };
  return (
    <div className={cn("flex min-w-0 flex-col gap-4", className)}>
      <div role="img" aria-label={items.map((it) => `${it.label} ${pct(it)}`).join(", ")} className="flex h-2.5 w-full gap-1">
        {items.map((it, i) => (
          <span key={it.label} className={cn("min-w-1.5 basis-0 rounded-full", `grow-${Math.max(1, Math.round(it.weight))}`, STOCK_FILL[colorAt(i, it.color)])} />
        ))}
      </div>
      {legend ? (
        <ul className="grid grid-cols-legend gap-x-4 gap-y-2">
          {items.map((it, i) => (
            <li key={it.label} className="flex min-w-0 items-center gap-2 text-small">
              <span className={cn("size-2.5 flex-none rounded-full", STOCK_FILL[colorAt(i, it.color)])} />
              <span className="min-w-0 flex-1 truncate text-caption font-semibold tracking-ticker">{it.label}</span>
              <span className="text-ink-2 tabular-nums">{pct(it)}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
