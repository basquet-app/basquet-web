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
  /** What the backend said; a general line when it gave none. */
  reason?: string;
};

export function OrderFailedDialog({ open, onClose, onRetry, basketName, amount, reason }: OrderFailedDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="err"
      icon="alert"
      kicker="Order stopped"
      title="Your order didn’t go through"
      description={reason ?? "We stopped it before anything was charged. Try again in a moment."}
      details={[
        { label: "You tried", value: amount > 0 ? `${formatUsd(amount)} of ${basketName}` : basketName },
        { label: "Charged", value: "$0.00" },
      ]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>
            Cancel
          </Button>
          <Button size="lg" variant="secondary" onClick={onRetry}>
            Try again
          </Button>
        </>
      }
    />
  );
}
