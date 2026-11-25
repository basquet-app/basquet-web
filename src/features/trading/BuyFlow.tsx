"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { PaymentMethod } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { NextBuyLine } from "./NextBuyLine";
import { OrderCosts } from "./OrderCosts";
import { OrderSplit } from "./OrderSplit";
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
  // Too little cash shows as the balance row turning red, not as a sentence under the amount.
  const sources: PaymentMethod[] = [{ id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "", tone: order.value > balance ? "down" : undefined }];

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
      <Dialog open={!submitted} onClose={onClose} label={`Buy ${basket.name}`}>
        <h2 className="text-status">Buy {basket.name}</h2>
        <AmountInput value={order.amount} onChange={order.setAmount} quick={[5, 25, 100, 250]} min={basket.minAmount} className="w-full px-0 pt-2 pb-1" />
        <SegmentedControl label="How often" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} className="w-full" />
        <NextBuyLine frequency={order.frequency} />
        <OrderSplit basket={basket} amount={order.value} />
        <PaymentMethodList methods={sources} value="balance" onChange={() => undefined} />
        <OrderCosts amount={order.value} />
        {/* Not enough to buy: the next step is adding money, so Deposit takes Buy's place, like the app. */}
        {order.value > balance ? (
          <DepositButton size="lg" block variant="primary" className="mt-2" />
        ) : (
          <Button size="lg" block disabled={order.invalid} onClick={submit} className="mt-2">
            {`Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim()}
          </Button>
        )}
      </Dialog>
      <OrderDialogs order={order} basketId={basket.id} basketName={basket.name} stockCount={stockCount} />
    </>
  );
}
