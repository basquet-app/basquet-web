"use client";

import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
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

export function ProcessingDialog({ open, onClose, basketName, amount, stockCount, side = "Buy" }: ProcessingDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="info"
      icon="basket"
      visual={<Spinner className="size-12 border-4 border-glass-3 border-t-lime" />}
      title={`${side === "Sell" ? "Selling" : "Buying"} ${basketName}`}
      description={`${formatUsd(amount)} · ${stockCount} ${stockCount === 1 ? "stock" : "stocks"}`}
      actions={<Button size="lg" variant="tertiary" onClick={onClose}>Close</Button>}
    >
      <p role="status" className="text-small text-ink-2">Waiting for confirmation. You can follow this order in Activity.</p>
    </StatusDialog>
  );
}
