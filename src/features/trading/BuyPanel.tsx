"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AmountInput } from "@/components/forms/AmountInput";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { formatUsdShort } from "@/lib/format";
import { FREQUENCIES } from "./frequencies";
import { GasFree } from "./GasFree";
import { OrderDialogs } from "./OrderDialogs";
import { TradeGate } from "./TradeGate";
import { useBuyOrder } from "./useBuyOrder";

const SIDES = ["Buy", { value: "Sell", label: "Sell", tone: "down" as const }];

type BuyPanelProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  balance: number;
  /** What you hold of this basket: the most you can sell. */
  held: number;
  minAmount: number;
};

export function BuyPanel({ basketId, basketName, stockCount, balance, held, minAmount }: BuyPanelProps) {
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const selling = side === "Sell";
  const limit = selling ? held : balance;
  const order = useBuyOrder({ basketId, balance: limit, minAmount: selling ? Math.min(minAmount, held) : minAmount });

  return (
    <section className="glass glass-rim flex flex-col gap-1 rounded-lg p-5 sm:p-6">
      <SegmentedControl label="Order type" block options={SIDES} value={side} onChange={(v) => setSide(v as "Buy" | "Sell")} />
      <AmountInput hideLabel neutral={selling} value={order.amount} onChange={order.setAmount} balance={limit} min={minAmount} side={side} className="-mx-2" />
      <SegmentedControl label="Frequency" block neutral={selling} options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
      <div className="mt-5 flex flex-col gap-3">
        <TradeGate>
          <Button size="lg" block variant={selling ? "danger" : "primary"} disabled={order.invalid} onClick={() => order.submit(side)} loading={order.flow.is("processing")}>
            {side} for {formatUsdShort(order.value)}
          </Button>
        </TradeGate>
        <p className="flex justify-center text-small">
          <GasFree />
        </p>
      </div>
      <OrderDialogs order={order} basketId={basketId} basketName={basketName} stockCount={stockCount} side={side} />
    </section>
  );
}
