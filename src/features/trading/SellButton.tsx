"use client";

import { Button } from "@/components/ui/Button";
import { BoughtDialog } from "./BoughtDialog";
import { ConfirmSellDialog } from "./ConfirmSellDialog";
import { OrderFailedDialog } from "./OrderFailedDialog";
import { OrderPendingDialog } from "./OrderPendingDialog";
import { ProcessingDialog } from "./ProcessingDialog";
import { useSellAll } from "./useSellAll";

type SellButtonProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  proceeds: number;
  gain: number;
  size?: "sm" | "md";
};

export function SellButton({ basketId, basketName, stockCount, proceeds, gain, size = "md" }: SellButtonProps) {
  const { flow, error, orderId, txHash, settled, confirm } = useSellAll({ kind: "sell", basketId });
  const shared = { basketName, amount: proceeds, stockCount };
  return (
    <>
      <Button variant="tertiary" size={size} onClick={() => flow.setStep("confirm")}>
        Sell
      </Button>
      <ConfirmSellDialog open={flow.is("confirm")} onClose={flow.reset} onConfirm={confirm} basketName={basketName} stockCount={stockCount} proceeds={proceeds} gain={gain} />
      <ProcessingDialog open={flow.is("selling")} onClose={flow.reset} side="Sell" settled={settled} {...shared} />
      <BoughtDialog open={flow.is("sold")} onClose={flow.reset} side="Sell" basketId={basketId} orderId={orderId} txHash={txHash} {...shared} />
      <OrderPendingDialog open={flow.is("pending")} onClose={flow.reset} basketName={basketName} side="Sell" />
      <OrderFailedDialog open={flow.is("failed")} onClose={flow.reset} onRetry={confirm} basketName={basketName} amount={proceeds} reason={error} />
    </>
  );
}
