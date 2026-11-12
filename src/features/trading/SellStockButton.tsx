"use client";

import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { OrderFailedDialog } from "./OrderFailedDialog";
import { OrderPendingDialog } from "./OrderPendingDialog";
import { useSellAll } from "./useSellAll";

type SellStockButtonProps = { basketId: string; basketName: string; ticker: string; stockName: string };

// Sell one stock out of a basket you own (everything of it), leaving the rest of the basket as it is.
export function SellStockButton({ basketId, basketName, ticker, stockName }: SellStockButtonProps) {
  const toast = useToast();
  const { flow, error, confirm } = useSellAll({ kind: "sell_stock", basketId, ticker }, () =>
    toast({ kind: "ok", title: `Sold your ${ticker}`, description: `The cash from ${basketName} is back in your balance.` }),
  );

  return (
    <>
      <Button variant="tertiary" size="sm" aria-label={`Sell ${ticker}`} onClick={() => flow.setStep("confirm")}>
        Sell
      </Button>
      <StatusDialog
        open={flow.is("confirm") || flow.is("selling")}
        onClose={flow.reset}
        dismissible={!flow.is("selling")}
        kind="warn"
        icon="alert"
        title={`Sell all your ${stockName}?`}
        description={`We’ll sell the ${ticker} in your ${basketName} at market price and move the cash to your balance. The other stocks stay put.`}
        actions={
          <>
            <Button size="lg" variant="tertiary" onClick={flow.reset} disabled={flow.is("selling")}>
              Keep it
            </Button>
            <Button size="lg" variant="danger" onClick={confirm} loading={flow.is("selling")}>
              Sell {ticker}
            </Button>
          </>
        }
      />
      <OrderPendingDialog open={flow.is("pending")} onClose={flow.reset} basketName={`${ticker} in ${basketName}`} side="Sell" />
      <OrderFailedDialog open={flow.is("failed")} onClose={flow.reset} onRetry={confirm} basketName={`${ticker} in ${basketName}`} amount={0} reason={error} />
    </>
  );
}
