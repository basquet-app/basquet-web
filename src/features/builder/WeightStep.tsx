import { StockIcon } from "@/components/market/StockIcon";
import type { AllocationItem } from "@/types/stock";
import { weightPct } from "./draft";
import { WeightStepper } from "./WeightStepper";

type WeightStepProps = {
  items: AllocationItem[];
  names: Record<string, string>;
  onNudge: (ticker: string, delta: number) => void;
};

const STEP = 5;

export function WeightStep({ items, names, onNudge }: WeightStepProps) {
  return (
    <ul className="fade-bottom min-h-0 flex-1 overflow-y-auto pb-8">
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-3 py-2">
          <StockIcon ticker={it.label} color={it.color} size={36} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-control font-semibold">{names[it.label] ?? it.label}</span>
            <span className="block text-small font-semibold tracking-ticker text-ink-3">{it.label}</span>
          </span>
          <WeightStepper
            label={it.label}
            value={weightPct(items, it)}
            canLower={it.weight > STEP}
            onLower={() => onNudge(it.label, -STEP)}
            onRaise={() => onNudge(it.label, STEP)}
          />
        </li>
      ))}
    </ul>
  );
}
