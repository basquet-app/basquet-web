"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { ProgressSteps } from "@/components/dialogs/ProgressSteps";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { formatUsd } from "@/lib/format";

type ProcessingDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  side?: "Buy" | "Sell";
};

// The order call only answers once it's finished, so the steps move on a clock: the swaps take a few seconds, then Base confirms.
const SWAPS_MS = 5_000;

function useSwapsDone(open: boolean) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setDone(true), SWAPS_MS);
    return () => {
      clearTimeout(timer);
      setDone(false);
    };
  }, [open]);
  return done;
}

// Live progress for an order; selling runs the same three steps in reverse, ending with cash in your balance.
export function ProcessingDialog({ open, onClose, basketName, amount, stockCount, side = "Buy" }: ProcessingDialogProps) {
  const swapped = useSwapsDone(open);
  const trading = swapped ? "done" : "now";
  const confirming = swapped ? "now" : "todo";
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
                { label: `Back in your balance · ${formatUsd(amount)}`, state: "todo" },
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
