import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { pct } from "@/lib/drift";
import { driftBody } from "@/lib/rebalance-copy";
import type { WeightPair } from "@/types/rebalance";

type DriftCardProps = { driftBps: number; weights: WeightPair[]; onRebalance: () => void };

// The basket has drifted: how far, the one stock that moved most (so it's concrete), and Rebalance.
export function DriftCard({ driftBps, weights, onRebalance }: DriftCardProps) {
  return (
    <section className="glass glass-rim flex flex-col gap-4 rounded-lg p-4 sm:flex-row sm:p-5 sm:items-center" aria-label="Off target">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className="flex size-10 flex-none items-center justify-center rounded-full bg-glass-2 text-lime">
          <Icon name="swap" size={18} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-semibold">{pct(driftBps)} off target</p>
          <p className="text-small text-ink-2">{driftBody(weights)}</p>
        </div>
      </div>
      <Button size="sm" variant="secondary" icon="swap" onClick={onRebalance} className="max-sm:w-full">
        Rebalance
      </Button>
    </section>
  );
}
