"use client";

import { useEffect, useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { FREQUENCIES, frequencyCta } from "./frequencies";
import { GasFree } from "./GasFree";
import { OrderDialogs } from "./OrderDialogs";
import { useBuyOrder } from "./useBuyOrder";

type BuyFlowProps = {
  basket: Basket;
  balance: number;
  onClose: () => void;
};

// Minimal buy modal, laid out like the basket page's buy panel; pays from your balance.
export function BuyFlow({ basket, balance, onClose }: BuyFlowProps) {
  const order = useBuyOrder({ balance, minAmount: basket.minAmount });
  const [submitted, setSubmitted] = useState(false);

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
      <Dialog open={!submitted} onClose={onClose} label={`Buy ${basket.name}`} size="md">
        <h2 className="pr-12 text-title">Buy {basket.name}</h2>
        <AmountInput hideLabel value={order.amount} onChange={order.setAmount} balance={balance} min={basket.minAmount} className="-mx-2 py-2" />
        <SegmentedControl label="Frequency" block options={FREQUENCIES} value={order.frequency} onChange={order.setFrequency} />
        <div className="flex flex-col gap-3">
          <Button size="lg" block disabled={order.invalid} onClick={submit}>
            {`Buy ${formatUsdShort(order.value)} ${frequencyCta(order.frequency)}`.trim()}
          </Button>
          <p className="flex justify-center text-small">
            <GasFree />
          </p>
        </div>
      </Dialog>
      <OrderDialogs order={order} basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} />
    </>
  );
}
