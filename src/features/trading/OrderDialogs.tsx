"use client";

import { BoughtDialog } from "./BoughtDialog";
import { ProcessingDialog } from "./ProcessingDialog";
import type { BuyOrder } from "./useBuyOrder";

type OrderDialogsProps = {
  order: BuyOrder;
  basketId: string;
  basketName: string;
  stockCount: number;
  side?: "Buy" | "Sell";
  onDone?: () => void;
};

export function OrderDialogs({ order, basketId, basketName, stockCount, side, onDone }: OrderDialogsProps) {
  const shared = { onClose: order.flow.reset, basketName, amount: order.value, stockCount };
  return (
    <>
      <ProcessingDialog open={order.flow.is("processing")} {...shared} side={side} />
      <BoughtDialog
        open={order.flow.is("bought")}
        {...shared}
        onClose={() => {
          order.flow.reset();
          onDone?.();
        }}
        repeats={side === "Sell" ? undefined : order.repeats}
        side={side}
        basketId={basketId}
      />
    </>
  );
}
