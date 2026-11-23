"use client";

import { useState } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { AmountInput } from "@/components/forms/AmountInput";
import { Button } from "@/components/ui/Button";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { sellPicks } from "@/lib/sell-stock";
import { OrderDialogs } from "./OrderDialogs";
import { useBuyOrder } from "./useBuyOrder";

type SellStockButtonProps = { basketId: string; basketName: string; ticker: string; stockName: string; held: number };

// Sell some or all of one stock out of a basket you own, up to its share of your holding; the rest of the basket stays put.
export function SellStockButton({ basketId, basketName, ticker, stockName, held }: SellStockButtonProps) {
  const [open, setOpen] = useState(false);
  const order = useBuyOrder({ basketId, balance: held, minAmount: 0.01, initialAmount: Math.min(5, held), ticker });

  function submit() {
    setOpen(false);
    order.submit("Sell");
  }

  return (
    <>
      <Button variant="tertiary" size="sm" aria-label={`Sell ${ticker}`} onClick={() => setOpen(true)}>
        Sell
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label={`Sell ${ticker}`}>
        <h2 className="text-status">Sell {stockName}</h2>
        <AmountInput
          side="Sell"
          neutral
          value={order.amount}
          onChange={order.setAmount}
          quick={sellPicks(held)}
          max={held > 0 ? held : undefined}
          balance={held}
          holding={ticker}
          min={0.01}
          note={`You hold ${formatUsd(held)} of ${ticker} in ${basketName}. The other stocks stay, so the basket ends up off its target mix until you rebalance.`}
          className="w-full px-0 pt-2 pb-1"
        />
        <Button size="lg" block variant="danger" disabled={order.invalid} onClick={submit} className="mt-2">
          Sell {formatUsdShort(order.value)} of {ticker}
        </Button>
      </Dialog>
      <OrderDialogs order={order} basketId={basketId} basketName={`${ticker} from ${basketName}`} stockCount={1} side="Sell" />
    </>
  );
}
