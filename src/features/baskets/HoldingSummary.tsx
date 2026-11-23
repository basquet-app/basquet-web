import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import { holdingGain } from "@/lib/holdings";
import type { PortfolioPosition } from "@/types/portfolio";

const TONE = { up: "text-up", down: "text-down", flat: "text-ink-2" };

// On a basket you own: what your part is worth now and how much you're up or down since you bought. No + or − signs: the
// "Your gain" or "Your loss" label (since you bought, not the chart's period) and the colour already say which.
export function HoldingSummary({ position }: { position: Pick<PortfolioPosition, "value" | "cost" | "returnPct"> }) {
  const { gain, tone } = holdingGain(position);
  return (
    <section aria-label="Your holding" className="glass glass-rim flex items-center justify-between gap-4 rounded-lg px-4 py-3 sm:px-5 sm:py-4">
      <div className="flex flex-col gap-0.5">
        <p className="text-small text-ink-2">Your holding</p>
        <p className="text-lead font-semibold tabular-nums">{formatUsd(position.value)}</p>
      </div>
      <div className="flex flex-col items-end gap-0.5">
        <p className="text-small text-ink-2">{tone === "down" ? "Your loss" : "Your gain"}</p>
        <p className={cn("text-lead font-semibold tabular-nums", TONE[tone])}>
          {formatUsd(Math.abs(gain))} ({Math.abs(position.returnPct).toFixed(2)}%)
        </p>
      </div>
    </section>
  );
}
