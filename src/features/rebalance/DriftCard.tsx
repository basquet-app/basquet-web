import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { pct } from "@/lib/drift";
import { driftBody } from "@/lib/rebalance-copy";
import type { WeightPair } from "@/types/rebalance";

type DriftCardProps = { driftBps: number; weights: WeightPair[]; onRebalance: () => void };

// The basket has drifted: how far, the one stock that moved most (so it's concrete), and Rebalance.
export function DriftCard({ driftBps, weights, onRebalance }: DriftCardProps) {
  return (
    <section className="flex items-center gap-3 rounded-sm bg-surface px-4 py-3 sm:gap-4" aria-label="Off target">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className="hidden size-9 sm:flex flex-none items-center justify-center rounded-full bg-glass-2 text-accent">
          <Icon name="swap" size={18} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-semibold">{pct(driftBps)} off target</p>
          <p className="text-small text-ink-2">{driftBody(weights)}</p>
        </div>
      </div>
      <Button size="sm" variant="tertiary" onClick={onRebalance} className="max-sm:px-3">
        Rebalance
      </Button>
    </section>
  );
}
