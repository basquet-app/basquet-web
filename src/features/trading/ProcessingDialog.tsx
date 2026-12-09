"use client";

import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { ProgressSteps } from "@/components/dialogs/ProgressSteps";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { formatUsd } from "@/lib/format";
import { useProgressStage } from "./useProgressStage";

type ProcessingDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  side?: "Buy" | "Sell";
  /** The order is through: tick the remaining steps. */
  settled?: boolean;
};

// Live progress for an order; selling runs the same three steps in reverse, ending with cash in your balance.
export function ProcessingDialog({ open, onClose, basketName, amount, stockCount, side = "Buy", settled = false }: ProcessingDialogProps) {
  const stage = useProgressStage(open, settled);
  const trading = stage >= 1 ? "done" : "now";
  const confirming = stage >= 2 ? "done" : stage === 1 ? "now" : "todo";
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="info"
      icon="basket"
      visual={<Spinner className="size-18 border-6 border-glass-3 border-t-lime border-r-glass-3" />}
      title={`${side === "Sell" ? "Selling" : "Buying"} ${basketName}`}
      description="Usually under 30 seconds. You can close this. We’ll let you know when it’s done."
      actions={<Button size="lg" variant="tertiary" onClick={onClose}>Close</Button>}
    >
      <ProgressSteps
        steps={
          side === "Sell"
            ? [
                { label: `Selling ${stockCount} stocks`, state: trading },
                { label: "Confirming on Base", state: confirming },
                { label: `Back in your balance · ${formatUsd(amount)}`, state: stage >= 2 ? "done" : "todo" },
              ]
            : [
                { label: `Paid ${formatUsd(amount)}`, state: "done" },
                { label: `Buying ${stockCount} stocks`, state: trading },
                { label: "Confirming on Base", state: confirming },
              ]
        }
      />
    </StatusDialog>
  );
}
