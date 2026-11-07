"use client";

import { Button } from "@/components/ui/Button";
import { useFlow } from "@/hooks/useFlow";
import { useToast } from "@/components/toasts/useToast";
import { formatUsd } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import { ConfirmSellDialog } from "./ConfirmSellDialog";

type SellButtonProps = {
  basketName: string;
  stockCount: number;
  proceeds: number;
  gain: number;
  size?: "sm" | "md";
};

export function SellButton({ basketName, stockCount, proceeds, gain, size = "md" }: SellButtonProps) {
  const flow = useFlow<"idle" | "confirm" | "selling">("idle");
  const toast = useToast();

  async function confirm() {
    flow.setStep("selling");
    await simulateRequest();
    flow.reset();
    toast({ kind: "ok", title: `Sold ${basketName}`, description: `${formatUsd(proceeds)} is back in your balance.` });
  }

  return (
    <>
      <Button variant="tertiary" size={size} onClick={() => flow.setStep("confirm")}>
        Sell
      </Button>
      <ConfirmSellDialog
        open={!flow.is("idle")}
        onClose={flow.reset}
        onConfirm={confirm}
        loading={flow.is("selling")}
        basketName={basketName}
        stockCount={stockCount}
        proceeds={proceeds}
        gain={gain}
      />
    </>
  );
}
