"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import { AmountInput } from "@/components/forms/AmountInput";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { formatUsdShort } from "@/lib/format";
import { ORDER_LIMIT, buyShortfall, maxBuyAmount, spendableCash } from "@/lib/amount";
import { BuySummary } from "./BuySummary";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { TradeGate } from "./TradeGate";
import { useBuyOrder } from "./useBuyOrder";
import { useSignedIn } from "@/hooks/useSignedIn";
import type { Basket } from "@/types/basket";
import { NextBuyLine } from "./NextBuyLine";
import { OrderCosts } from "./OrderCosts";
import { OrderSplit } from "./OrderSplit";
import { useCreatorFeeBps } from "./useCreatorFee";

const SIDES = ["Buy", { value: "Sell", label: "Sell", tone: "down" as const }];

type BuyPanelProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  balance: number;
  /** What you hold of this basket: the most you can sell. */
  held: number;
  minAmount: number;
  /** Its stocks, who made it and their fee, for the split under the amount. */
  basket: Pick<Basket, "allocation" | "creatorFee" | "curator">;
};

export function BuyPanel({ basketId, basketName, stockCount, balance, held, minAmount, basket }: BuyPanelProps) {
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const signedIn = useSignedIn();
  const selling = side === "Sell";
  const limit = selling ? held : balance;
  // Selling has no minimum: any amount from a cent up to what you hold.
  const orderMin = selling ? 0.01 : minAmount;
  const order = useBuyOrder({ basketId, balance: limit, minAmount: orderMin, creatorFeeBps: useCreatorFeeBps(basket) });

  return (
    <section className="glass glass-rim flex flex-col gap-1 rounded-lg p-5 sm:p-6">
      <SegmentedControl label="Order type" block options={SIDES} value={side} onChange={(v) => setSide(v as "Buy" | "Sell")} />
      <AmountInput hideLabel max={!signedIn ? undefined : selling ? spendableCash(held) : maxBuyAmount(balance)} neutral={selling} value={order.amount} onChange={order.setAmount} balance={selling ? limit : undefined} min={orderMin} side={side} className="-mx-2" />
      {selling ? null : (
        <>
          <SegmentedControl label="How often" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
          <NextBuyLine frequency={order.frequency} className="mt-3" />
        </>
      )}
      <div className="mt-5 flex flex-col gap-3">
        {selling ? (
          <>
            <OrderSplit basket={basket} amount={order.value} sell />
            <OrderCosts amount={order.value} sell />
          </>
        ) : (
          <BuySummary basket={basket} amount={order.value} minAmount={minAmount} balance={signedIn ? balance : undefined} />
        )}
        {/* Not enough to buy: Deposit takes Buy's place, like the app. */}
        {!selling && signedIn && buyShortfall(order.value, minAmount, balance) > 0 ? (
          <DepositButton size="lg" block variant="primary" />
        ) : (
          <TradeGate needsKey={!selling && !!order.repeats}>
            <Button size="lg" block variant={selling ? "danger" : "primary"} disabled={order.invalid || (!selling && order.value > ORDER_LIMIT)} onClick={() => order.submit(side)} loading={order.flow.is("processing")}>
              {[side, formatUsdShort(order.value), !selling && frequencyCta(order.frequency)].filter(Boolean).join(" ")}
            </Button>
          </TradeGate>
        )}
      </div>
      <OrderDialogs order={order} basketId={basketId} basketName={basketName} stockCount={stockCount} side={side} />
    </section>
  );
}
