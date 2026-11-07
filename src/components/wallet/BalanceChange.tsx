"use client";

import { Icon } from "@/components/ui/Icon";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { cn } from "@/lib/cn";
import { direction, formatSignedUsd } from "@/lib/format";

type BalanceChangeProps = {
  value: number;
  amount: number;
};

const TONES = { up: "text-up", down: "text-down", flat: "text-ink-2" };
const WORDS = { up: "Up", down: "Down", flat: "Unchanged" };

// Trend icon and percent in the direction colour, dollar change in muted text.
export function BalanceChange({ value, amount }: BalanceChangeProps) {
  const { hidden } = useBalanceVisibility();
  const dir = direction(value);
  const pct = `${Math.abs(value).toFixed(2)}%`;
  if (hidden) return <span className="text-control font-medium text-ink-2">{HIDDEN_AMOUNT}</span>;
  return (
    <span className="inline-flex items-center gap-2 text-control tabular-nums whitespace-nowrap">
      <span className="sr-only">{`${WORDS[dir]} ${pct}, ${formatSignedUsd(amount)}`}</span>
      <span aria-hidden className={cn("inline-flex items-center gap-1 font-semibold", TONES[dir])}>
        <Icon name={dir === "down" ? "trend-down" : "trend-up"} size={16} />
        {pct}
      </span>
      <span aria-hidden className="font-medium text-ink-2">{formatSignedUsd(amount)}</span>
    </span>
  );
}
