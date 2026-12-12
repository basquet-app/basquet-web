import { colorAt } from "@/lib/stock-color";
import { STOCK_FILL } from "@/constants/stock-colors";
import { StockIcon } from "@/components/market/StockIcon";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";
import { WeightStepper } from "./WeightStepper";

type WeightStepProps = {
  items: AllocationItem[];
  names: Record<string, string>;
  onSet: (ticker: string, pct: number) => void;
};

// Each stock with the app's − % + pill; the other stocks share what's left, so the total stays 100%.
export function WeightStep({ items, names, onSet }: WeightStepProps) {
  const most = 100 - (items.length - 1);
  return (
    <>
    <div className="mb-3 flex h-2 shrink-0 gap-0.5 overflow-hidden rounded-full" aria-hidden>
      {items.map((item, i) => (
        <span key={item.label} className={`${STOCK_FILL[colorAt(i, item.color)]} basis-0 transition-[flex-grow] duration-300`} style={{ flexGrow: weightPct(items, item) }} />
      ))}
    </div>
    <ul className="fade-bottom min-h-0 flex-1 overflow-y-auto pb-8">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-3 py-2">
          <StockIcon ticker={it.label} color={it.color} size={36} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-control font-semibold">{names[it.label] ?? it.label}</span>
            <span className="block text-small font-semibold tracking-ticker text-ink-3">{it.label}</span>
          </span>
          <WeightStepper label={it.label} value={weightPct(items, it)} max={most} onSet={(pct) => onSet(it.label, pct)} />
        </li>
      ))}
    </ul>
    </>
  );
}
