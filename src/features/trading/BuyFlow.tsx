"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { ORDER_LIMIT, buyShortfall, maxBuyAmount } from "@/lib/amount";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { NextBuyLine } from "./NextBuyLine";
import { BuySummary } from "./BuySummary";
import { useCreatorFeeBps } from "./useCreatorFee";
import { useBuyOrder } from "./useBuyOrder";

type BuyFlowProps = {
  basket: Basket;
  balance: number;
  initialAmount?: number;
  onClose: () => void;
};

// Buy modal styled like Deposit (narrow, centred), then the processing and success screens.
export function BuyFlow({ basket, balance, initialAmount, onClose }: BuyFlowProps) {
  const order = useBuyOrder({ basketId: basket.id, balance, minAmount: basket.minAmount, initialAmount, creatorFeeBps: useCreatorFeeBps(basket) });
  const [submitted, setSubmitted] = useState(false);
  const stockCount = basket.allocation.length;
  // Once the processing and success screens close, the whole flow is done.
  useEffect(() => {
    if (submitted && order.flow.is("idle")) onClose();
  }, [submitted, order.flow, onClose]);

  function submit() {
    setSubmitted(true);
    order.submit();
  }

  return (
    <>
      <Dialog phoneClose open={!submitted} onClose={onClose} label={`Buy ${basket.name}`}>
        <h2 className="px-7 text-status wrap-anywhere">Buy {basket.name}</h2>
        <AmountInput value={order.amount} onChange={order.setAmount} max={maxBuyAmount(balance)} min={basket.minAmount} className="trade-amount w-full px-0 pt-2 pb-1" />
        <SegmentedControl label="How often" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} className="trade-frequency w-full" />
        <NextBuyLine frequency={order.frequency} />
        <BuySummary basket={basket} amount={order.value} minAmount={basket.minAmount} balance={balance} />
        {/* Not enough to buy: the next step is adding money, so Deposit takes Buy's place, like the app. */}
        {order.value <= ORDER_LIMIT && buyShortfall(order.value, basket.minAmount, balance) > 0 ? (
          <DepositButton size="lg" block variant="primary" className="mt-2" />
        ) : (
          <Button size="lg" block disabled={order.invalid || order.value > ORDER_LIMIT} onClick={submit} className="mt-2">
            {`Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim()}
          </Button>
        )}
      </Dialog>
      <OrderDialogs order={order} basketId={basket.id} basketName={basket.name} stockCount={stockCount} />
    </>
  );
}
