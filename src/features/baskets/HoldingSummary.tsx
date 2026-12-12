"use client";

import { HIDDEN_AMOUNT } from "@/constants/copy";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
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
  const { hidden } = useBalanceVisibility();
  const money = (value: number) => hidden ? HIDDEN_AMOUNT : formatUsd(value);
  const { gain, tone } = holdingGain(position);
  return (
    <section aria-label="Your holding" className="grid grid-cols-3 gap-x-2 border-y border-line py-4 sm:gap-x-5 sm:py-5">
      <Stat label="Your holding">
        <p className="text-control font-semibold tabular-nums wrap-anywhere sm:text-title">{money(position.value)}</p>
      </Stat>
      <Stat label="Invested">
        <p className="text-control font-semibold tabular-nums wrap-anywhere sm:text-title">{money(position.cost)}</p>
      </Stat>
      <Stat label={tone === "down" ? "Your loss" : "Your gain"}>
        <p className="flex flex-wrap items-center gap-2">
          <span className={cn("text-control font-semibold tabular-nums wrap-anywhere sm:text-title", TONE[tone])}>{money(Math.abs(gain))}</span>
          <span className={cn("rounded-full px-2 py-0.5 text-caption font-semibold tabular-nums", CHIP[tone])}>{Math.abs(position.returnPct).toFixed(2)}%</span>
        </p>
      </Stat>
    </section>
  );
}
