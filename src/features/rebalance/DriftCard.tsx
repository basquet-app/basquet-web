import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { pct } from "@/lib/drift";
import type { WeightPair } from "@/types/rebalance";

type DriftCardProps = { driftBps: number; weights: WeightPair[]; onRebalance: () => void };

// The basket has drifted: how far, the one stock that moved most (so it's concrete), and Rebalance.
export function DriftCard({ driftBps, weights, onRebalance }: DriftCardProps) {
  const top = [...weights].sort((a, b) => Math.abs(b.actualBps - b.targetBps) - Math.abs(a.actualBps - a.targetBps))[0];
  return (
    <section className="glass glass-rim flex flex-col gap-4 rounded-lg p-4 sm:flex-row sm:p-5 sm:items-center" aria-label="Off target">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <span className="flex size-10 flex-none items-center justify-center rounded-full bg-glass-2 text-lime">
          <Icon name="swap" size={18} />
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="font-semibold">{pct(driftBps)} off target</p>
          <p className="text-small text-ink-2">
            {top
              ? `Prices moved, so ${top.ticker} is ${pct(top.actualBps)} of your basket instead of ${pct(top.targetBps)}.`
              : "Prices moved your mix away from the target weights."}
          </p>
        </div>
      </div>
      <Button size="sm" variant="secondary" icon="swap" onClick={onRebalance} className="max-sm:w-full">
        Rebalance
      </Button>
    </section>
  );
}
