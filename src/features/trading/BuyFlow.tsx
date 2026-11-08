"use client";

import { useEffect, useMemo, useState } from "react";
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
import { useBuyOrder } from "./useBuyOrder";
import type { BuyPreset } from "./buy-modal-context";
import { PastBuysLine } from "./PastBuysLine";
import { getBasketSeries } from "@/services/catalog";

type BuyFlowProps = {
  basket: Basket;
  balance: number;
  /** Starting amount and frequency, e.g. carried over from the What if calculator. */
  preset?: BuyPreset;
  onClose: () => void;
};

const AMOUNT_SLIDER = { min: 5, max: 500, step: 5 };

// Buy modal styled like Add funds (narrow, centred), then the processing and success screens.
export function BuyFlow({ basket, balance, preset, onClose }: BuyFlowProps) {
  const order = useBuyOrder({ balance, minAmount: basket.minAmount, initialAmount: preset?.amount, initialFrequency: preset?.frequency });
  const series = useMemo(() => getBasketSeries(basket), [basket]);
  const [source, setSource] = useState<PaymentMethodId>("balance");
  const [submitted, setSubmitted] = useState(false);
  const stockCount = basket.allocation.length;
  const sources: PaymentMethod[] = [
    { id: "balance", title: "Basquet balance", detail: `${formatUsd(balance)} available`, icon: "wallet", cta: "" },
    { id: "apple-pay", title: "Apple Pay", detail: "Top up as you buy", cta: "" },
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
        <AmountInput value={order.amount} onChange={order.setAmount} slider={AMOUNT_SLIDER} balance={balance} min={basket.minAmount} note={`Gas-free. Spread across ${stockCount} stocks by weight.`} className="w-full px-0 pt-2 pb-1" />
        <SegmentedControl label="Frequency" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} className="w-full" />
        <PastBuysLine series={series} range="1Y" amount={order.value} frequency={order.frequency} align="center" />
        <PaymentMethodList methods={sources} value={source} onChange={setSource} />
        <Button size="lg" block disabled={order.invalid} onClick={submit} leading={source === "apple-pay" ? <BrandIcon name="apple" /> : undefined} className="mt-2">
          {`Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim()}
        </Button>
      </Dialog>
      <OrderDialogs order={order} basketId={basket.id} basketName={basket.name} stockCount={stockCount} />
    </>
  );
}
