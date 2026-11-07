"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { formatUsd } from "@/lib/format";

type OrderFailedDialogProps = {
  open: boolean;
  onClose: () => void;
  onRetry: () => void;
  basketName: string;
  amount: number;
};

export function OrderFailedDialog({ open, onClose, onRetry, basketName, amount }: OrderFailedDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="err"
      icon="alert"
      kicker="Order stopped"
      title="Your order didn’t go through"
      description="Prices moved more than your 2% limit while you were buying, so we stopped it. Nothing was charged."
      details={[
        { label: "You tried", value: `${formatUsd(amount)} of ${basketName}` },
        { label: "Price moved", value: "+2.4%", emphasis: "down" },
        { label: "Your limit", value: "2.0%" },
        { label: "Charged", value: "$0.00" },
      ]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>
            Cancel
          </Button>
          <Button size="lg" variant="secondary" onClick={onRetry}>
            Try at today’s price
          </Button>
        </>
      }
    />
  );
}
