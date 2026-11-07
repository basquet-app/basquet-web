"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { GiftButton } from "@/features/gifts/GiftButton";
import { AmountInput } from "@/components/forms/AmountInput";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { NOT_ADVICE } from "@/constants/copy";
import { Icon } from "@/components/ui/Icon";
import { formatUsdShort } from "@/lib/format";
import { FREQUENCIES } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { useBuyOrder } from "./useBuyOrder";

const SIDES = ["Buy", { value: "Sell", label: "Sell", tone: "down" as const }];

type BuyPanelProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  balance: number;
  minAmount: number;
};

export function BuyPanel({ basketId, basketName, stockCount, balance, minAmount }: BuyPanelProps) {
  const order = useBuyOrder({ balance, minAmount });
  const [side, setSide] = useState("Buy");

  return (
    <section className="glass glass-rim flex flex-col gap-1 rounded-lg p-5 sm:p-6">
      <SegmentedControl label="Order type" block options={SIDES} value={side} onChange={setSide} />
      <AmountInput value={order.amount} onChange={order.setAmount} balance={balance} min={minAmount} className="-mx-2" />
      <SegmentedControl label="Frequency" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
      <div className="my-4 flex items-center justify-between px-1 text-small">
        <span className="text-ink-2">Network fee</span>
        <span className="inline-flex items-center gap-1 font-semibold text-up">
          <Icon name="zap" size={14} />
          Free · gas covered
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <Button size="lg" block variant={side === "Sell" ? "danger" : "primary"} disabled={order.invalid} onClick={order.submit} loading={order.flow.is("processing")}>
          {side} for {formatUsdShort(order.value)}
        </Button>
        <GiftButton basketId={basketId} variant="secondary" size="lg" block>
          Gift this basket
        </GiftButton>
      </div>
      <p className="mt-3.5 text-center text-small text-ink-2">{NOT_ADVICE}</p>
      <OrderDialogs order={order} basketId={basketId} basketName={basketName} stockCount={stockCount} side={side === "Sell" ? "Sell" : "Buy"} />
    </section>
  );
}
