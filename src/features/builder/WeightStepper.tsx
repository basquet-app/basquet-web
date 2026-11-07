import { Icon } from "@/components/ui/Icon";

type WeightStepperProps = {
  label: string;
  value: number;
  canLower: boolean;
  onLower: () => void;
  onRaise: () => void;
};

const NUDGE = "grid size-7 place-items-center rounded-full text-ink-2 transition-colors hover:bg-glass-3 hover:text-ink focus-ring disabled:opacity-40 disabled:hover:bg-transparent";

// Compact − 30% + pill for one stock's share of the basket.
export function WeightStepper({ label, value, canLower, onLower, onRaise }: WeightStepperProps) {
  return (
    <span className="inline-flex flex-none items-center rounded-full bg-glass-2 p-1 shadow-hairline">
      <button type="button" aria-label={`Less ${label}`} disabled={!canLower} onClick={onLower} className={NUDGE}>
        <Icon name="minus" size={14} strokeWidth={2} />
      </button>
      <span className="w-12 text-center text-control font-semibold tabular-nums">{value}%</span>
      <button type="button" aria-label={`More ${label}`} onClick={onRaise} className={NUDGE}>
        <Icon name="plus" size={14} strokeWidth={2} />
      </button>
    </span>
  );
}
