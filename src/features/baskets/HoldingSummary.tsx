import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { formatUsd } from "@/lib/format";
import { holdingGain } from "@/lib/holdings";
import type { PortfolioPosition } from "@/types/portfolio";

const TONE = { up: "text-up", down: "text-down", flat: "text-ink-2" };
const CHIP = { up: "bg-up/15 text-up", down: "bg-down/15 text-down", flat: "bg-glass-3 text-ink-2" };

function Stat({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1 sm:not-first:border-l sm:not-first:border-line sm:not-first:pl-5", className)}>
      <p className="text-small text-ink-2">{label}</p>
      {children}
    </div>
  );
}

// On a basket you own: what your part is worth now, what you put in, and how much you're up or down since you bought. No + or −
// signs: the "Your gain" or "Your loss" label (since you bought, not the chart's period) and the colour already say which.
export function HoldingSummary({ position }: { position: Pick<PortfolioPosition, "value" | "cost" | "returnPct"> }) {
  const { gain, tone } = holdingGain(position);
  return (
    <section aria-label="Your holding" className="glass glass-rim grid grid-cols-2 gap-x-5 gap-y-4 rounded-lg px-4 py-4 sm:grid-cols-3 sm:px-5">
      <Stat label="Your holding" className="col-span-2 sm:col-span-1">
        <p className="text-title font-semibold tabular-nums">{formatUsd(position.value)}</p>
      </Stat>
      <Stat label="Invested">
        <p className="text-title font-semibold tabular-nums">{formatUsd(position.cost)}</p>
      </Stat>
      <Stat label={tone === "down" ? "Your loss" : "Your gain"}>
        <p className="flex flex-wrap items-center gap-2">
          <span className={cn("text-title font-semibold tabular-nums", TONE[tone])}>{formatUsd(Math.abs(gain))}</span>
          <span className={cn("rounded-full px-2 py-0.5 text-caption font-semibold tabular-nums", CHIP[tone])}>{Math.abs(position.returnPct).toFixed(2)}%</span>
        </p>
      </Stat>
    </section>
  );
}
