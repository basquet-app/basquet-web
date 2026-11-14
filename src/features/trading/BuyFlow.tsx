"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { PaymentMethodList } from "@/components/forms/PaymentMethodList";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import type { PaymentMethod, PaymentMethodId } from "@/constants/payment-methods";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { OrderDialogs } from "./OrderDialogs";
import { useApplePayBuy } from "./useApplePayBuy";
import { useBuyOrder } from "./useBuyOrder";

type BuyFlowProps = {
  basket: Basket;
  balance: number;
  initialAmount?: number;
  onClose: () => void;
};

// Buy modal styled like Add funds (narrow, centred), then the processing and success screens.
export function BuyFlow({ basket, balance, initialAmount, onClose }: BuyFlowProps) {
  const order = useBuyOrder({ basketId: basket.id, balance, minAmount: basket.minAmount, initialAmount });
  const [source, setSource] = useState<PaymentMethodId>("balance");
  const [submitted, setSubmitted] = useState(false);
  const stockCount = basket.allocation.length;
  const applePay = useApplePayBuy(source === "apple-pay", onClose);
  const byCard = source === "apple-pay";
  const cardNote = applePay.overCap(order.value) ? `Apple Pay is up to ${formatUsdShort(applePay.maxUsd ?? 0)} at a time for now.` : null;
  const sources: PaymentMethod[] = [
    { id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "" },
    { id: "apple-pay", title: "Apple Pay", detail: "Add the money now, then buy", cta: "" },
  ];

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
        <AmountInput value={order.amount} onChange={order.setAmount} quick={[5, 25, 100, 250]} balance={byCard ? undefined : balance} min={basket.minAmount} note={cardNote ?? `Gas-free. Spread across ${stockCount} stocks by weight.`} className="w-full px-0 pt-2 pb-1" />
        <SegmentedControl label="Frequency" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} className="w-full" />
        <PaymentMethodList methods={sources} value={source} onChange={setSource} />
        {byCard ? (
          <Button size="lg" block loading={applePay.paying} disabled={order.value < basket.minAmount || applePay.overCap(order.value)} onClick={() => applePay.pay(order.value)} leading={<BrandIcon name="apple" />} className="mt-2">
            {`Add ${formatUsdShort(order.value)} with Apple Pay`}
          </Button>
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
