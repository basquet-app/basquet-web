"use client";

import { useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { spendableCash } from "@/lib/amount";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { OrderDialogs } from "./OrderDialogs";
import { useBuyOrder } from "./useBuyOrder";

type SellSheetButtonProps = Omit<ButtonProps, "onClick" | "children"> & {
  basketId: string;
  basketName: string;
  stockCount: number;
  /** What you hold of this basket: the most you can sell. */
  held: number;
  minAmount: number;
};

// Phone basket page Sell: a sheet like the buy sheet, then the same processing and Sold screens as desktop.
export function SellSheetButton({ basketId, basketName, stockCount, held, minAmount, ...button }: SellSheetButtonProps) {
  const sellMin = Math.min(minAmount, spendableCash(held));
  const order = useBuyOrder({ basketId, balance: held, minAmount: sellMin });
  const [open, setOpen] = useState(false);

  function submit() {
    setOpen(false);
    order.submit("Sell");
  }

  return (
    <>
      <Button variant="danger" onClick={() => setOpen(true)} {...button}>
        Sell
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label={`Sell ${basketName}`}>
        <h2 className="text-status">Sell {basketName}</h2>
        <AmountInput
          side="Sell"
          neutral
          value={order.amount}
          onChange={order.setAmount}
          max={spendableCash(held)}
          balance={held}
          min={sellMin}
          note={`You hold ${formatUsd(held)}. We sell all ${stockCount} stocks by weight, with no network fees.`}
          className="w-full px-0 pt-2 pb-1"
        />
        <Button size="lg" block variant="danger" disabled={order.invalid || order.busy || order.value <= 0} onClick={submit} className="mt-2">
          Sell {formatUsdShort(order.value)}
        </Button>
      </Dialog>
      <OrderDialogs order={order} basketId={basketId} basketName={basketName} stockCount={stockCount} side="Sell" />
    </>
  );
}
