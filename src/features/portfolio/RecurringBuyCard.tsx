"use client";

import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { HIDDEN_AMOUNT } from "@/constants/copy";
import Link from "next/link";
import { useState } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Button } from "@/components/ui/Button";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import type { RecurringBuy } from "@/types/portfolio";

type RecurringBuyCardProps = {
  plan: RecurringBuy;
  basket?: Basket;
  paused: boolean;
  onToggle: () => void;
  onStop: () => void;
};

export function RecurringBuyCard({ plan, basket, paused, onToggle, onStop }: RecurringBuyCardProps) {
  const { hidden } = useBalanceVisibility();
  const [confirming, setConfirming] = useState(false);
  const details = [basket?.name ?? plan.basketId, paused ? "Paused" : `Next ${plan.nextBuy}`, hidden ? HIDDEN_AMOUNT : `${formatUsd(plan.amount * plan.buys)} invested`];
  return (
    <div className="group relative -mx-3 flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-glass">
      {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
      <div className="min-w-0 flex-1">
        {/* The whole card opens the basket; Pause and Stop stay their own buttons above the link. */}
        <Link href={`/baskets/${plan.basketId}`} className="block font-semibold after:absolute after:inset-0 after:rounded-md focus-ring">
          {hidden ? HIDDEN_AMOUNT : formatUsdShort(plan.amount)} {plan.cadence}
        </Link>
        <div className="truncate text-small text-ink-2">{details.join(" · ")}</div>
      </div>
      {confirming ? (
        <>
          <Button size="sm" variant="ghost" onClick={() => setConfirming(false)} className="relative z-10">
            Keep
          </Button>
          <Button size="sm" variant="danger" onClick={onStop} className="relative z-10">
            Stop
          </Button>
        </>
      ) : (
        <>
          <Button size="sm" variant={paused ? "primary" : "tertiary"} icon={paused ? "play" : "pause"} onClick={onToggle} className="relative z-10 min-w-28">
            {paused ? "Resume" : "Pause"}
          </Button>
          <Button size="sm" variant="ghost" icon="x" aria-label="Stop this recurring buy" onClick={() => setConfirming(true)} className="relative z-10" />
        </>
      )}
    </div>
  );
}
