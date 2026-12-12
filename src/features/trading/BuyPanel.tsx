"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { AmountInput } from "@/components/forms/AmountInput";
import { BuySummary } from "./BuySummary";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { ORDER_LIMIT, buyShortfall, maxBuyAmount, spendableCash } from "@/lib/amount";
import { useSignedIn } from "@/hooks/useSignedIn";
import type { Basket } from "@/types/basket";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { NextBuyLine } from "./NextBuyLine";
import { OrderDialogs } from "./OrderDialogs";
import { TradeGate } from "./TradeGate";
import { useBuyOrder } from "./useBuyOrder";
import { useCreatorFeeBps } from "./useCreatorFee";
import { PercentSlider } from "./exchange/PercentSlider";

type Tab = "Buy" | "Sell";
const TABS = ["Buy", { value: "Sell", label: "Sell", tone: "down" as const }];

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

// The basket page shares amount presets and the stock breakdown with the mobile sheet.
export function BuyPanel({ basketId, basketName, stockCount, balance, held, minAmount, basket }: BuyPanelProps) {
  const [tab, setTab] = useState<Tab>("Buy");
  const signedIn = useSignedIn();
  const selling = tab === "Sell";
  const side = selling ? "Sell" : "Buy";
  // Selling has no minimum: any amount from a cent up to what you hold.
  const orderMin = selling ? 0.01 : minAmount;
  const order = useBuyOrder({ basketId, balance: selling ? held : balance, minAmount: orderMin, creatorFeeBps: useCreatorFeeBps(basket) });
  const limit = selling ? spendableCash(held) : maxBuyAmount(balance);
  const percent = limit > 0 ? Math.min(100, Math.round((order.value / limit) * 100)) : 0;
  const short = !selling && signedIn && order.value <= ORDER_LIMIT && buyShortfall(order.value, minAmount, balance) > 0;

  function pick(next: Tab) {
    setTab(next);
    if (next === "Sell") order.setFrequency("once");
  }

  return (
    <section className="trade-panel flex flex-col gap-5 rounded-md border border-line bg-surface p-5" data-side={side}>
      <div className="flex items-center gap-2">
        <SegmentedControl label="Order type" options={TABS} value={tab} onChange={(v) => pick(v as Tab)} className="market-tabs order-tabs flex-1" />
        <Button variant="ghost" size="sm" icon="swap" aria-label={selling ? "Switch to buying" : "Switch to selling"} onClick={() => pick(selling ? "Buy" : "Sell")} />
      </div>
      <AmountInput
        label={selling ? "Sell" : "Spend"} hideLabel neutral={selling} side={side} holding={basketName}
        value={order.amount} onChange={order.setAmount} min={orderMin} max={signedIn ? limit : undefined}
        balance={selling && signedIn ? held : undefined} showAvailable={false}
        className="trade-amount min-w-0 gap-4 px-0 py-0" />
      {signedIn && (
        <div>
          <p className="mb-2 flex justify-between text-small text-ink-2"><span>{selling ? "You hold" : "Available to spend"}</span><span className="font-medium text-ink tabular-nums">{formatUsd(limit)}</span></p>
          <PercentSlider value={percent} belowOne={order.value > 0 && order.value * 100 < limit} disabled={limit <= 0}
            onChange={(p) => order.setAmount(p ? (Math.floor(Math.round(limit * 100) * p / 100) / 100).toFixed(2) : "")} />
        </div>
      )}
      {selling ? (
        <p className="text-center text-small text-ink-2">Receive USDC · No network fee</p>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <SegmentedControl label="How often" className="trade-frequency" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
            <div className="min-h-5 text-center text-small text-ink-2">
              {order.repeats ? <NextBuyLine frequency={order.frequency} /> : `Minimum ${formatUsd(minAmount)}`}
            </div>
          </div>
          <BuySummary basket={basket} amount={order.value} minAmount={minAmount} />
          {short && <p className="text-small text-ink-2">Add {formatUsd(buyShortfall(order.value, minAmount, balance))} more to buy.</p>}
        </>
      )}
      {short ? (
        <DepositButton size="lg" block variant="primary" />
      ) : (
        <TradeGate needsKey={!selling && !!order.repeats}>
          <Button aria-label={[side, formatUsdShort(order.value), basketName, frequencyCta(order.frequency)].filter(Boolean).join(" ")} size="lg" block variant={selling ? "danger" : "primary"} disabled={order.invalid || (!selling && order.value > ORDER_LIMIT)} onClick={() => order.submit(side)} loading={order.busy || order.retrying}>
            {[side, formatUsdShort(order.value), frequencyCta(order.frequency)].filter(Boolean).join(" ")}
          </Button>
        </TradeGate>
      )}
      <OrderDialogs order={order} basketId={basketId} basketName={basketName} stockCount={stockCount} side={side} />
    </section>
  );
}
