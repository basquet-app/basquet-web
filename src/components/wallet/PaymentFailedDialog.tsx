"use client";

import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { StatusDialog } from "@/components/dialogs/StatusDialog";

type PaymentFailedDialogProps = {
  open: boolean;
  onClose: () => void;
  onRetry: () => void;
  amount: number;
  method: string;
  /** What went wrong, when the backend said. */
  reason?: string;
};

export function PaymentFailedDialog({ open, onClose, onRetry, amount, method, reason }: PaymentFailedDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="err"
      icon="x"
      kicker="Payment failed"
      title={`${method} didn’t go through`}
      description={`${reason ?? "Your bank declined the payment."} Nothing was charged.`}
      details={[
        { label: "Amount", value: formatUsd(amount) },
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
