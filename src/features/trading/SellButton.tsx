"use client";

import { Button } from "@/components/ui/Button";
import { useFlow } from "@/hooks/useFlow";
import { simulateRequest } from "@/lib/simulate";
import { BoughtDialog } from "./BoughtDialog";
import { ConfirmSellDialog } from "./ConfirmSellDialog";
import { ProcessingDialog } from "./ProcessingDialog";

type SellButtonProps = {
  basketId: string;
  basketName: string;
  stockCount: number;
  proceeds: number;
  gain: number;
  size?: "sm" | "md";
};

export function SellButton({ basketId, basketName, stockCount, proceeds, gain, size = "md" }: SellButtonProps) {
  const flow = useFlow<"idle" | "confirm" | "selling" | "sold">("idle");

  async function confirm() {
    flow.setStep("selling");
    await simulateRequest(2200);
    flow.setStep("sold");
  }

  return (
    <>
      <Button variant="tertiary" size={size} onClick={() => flow.setStep("confirm")}>
        Sell
      </Button>
      <ConfirmSellDialog
        open={flow.is("confirm")}
        onClose={flow.reset}
        onConfirm={confirm}
        basketName={basketName}
        stockCount={stockCount}
        proceeds={proceeds}
        gain={gain}
      />
      <ProcessingDialog open={flow.is("selling")} onClose={flow.reset} side="Sell" basketName={basketName} amount={proceeds} stockCount={stockCount} />
      <BoughtDialog open={flow.is("sold")} onClose={flow.reset} side="Sell" basketId={basketId} basketName={basketName} amount={proceeds} stockCount={stockCount} />
    </>
  );
}
