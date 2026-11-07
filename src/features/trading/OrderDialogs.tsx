"use client";

import { BoughtDialog } from "./BoughtDialog";
import { ProcessingDialog } from "./ProcessingDialog";
import type { BuyOrder } from "./useBuyOrder";

type OrderDialogsProps = {
  order: BuyOrder;
  basketName: string;
  stockCount: number;
  onDone?: () => void;
};

export function OrderDialogs({ order, basketName, stockCount, onDone }: OrderDialogsProps) {
  const shared = { onClose: order.flow.reset, basketName, amount: order.value, stockCount };
  return (
    <>
      <ProcessingDialog open={order.flow.is("processing")} {...shared} />
      <BoughtDialog
        open={order.flow.is("bought")}
        {...shared}
        onClose={() => {
          order.flow.reset();
          onDone?.();
        }}
        repeats={order.repeats}
      />
    </>
  );
}
