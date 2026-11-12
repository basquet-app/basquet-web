"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";

type OrderPendingDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  side?: "Buy" | "Sell";
};

// The order was placed but hasn't settled after a minute: it finishes in the background, so there's nothing to retry.
export function OrderPendingDialog({ open, onClose, basketName, side = "Buy" }: OrderPendingDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="ok"
      icon="repeat"
      kicker="Order placed"
      title={side === "Sell" ? `Still selling ${basketName}` : `Still buying ${basketName}`}
      description="It’s taking longer than usual. It will show in your portfolio when it’s done, and we’ll notify you. No need to try again."
      actions={
        <Button size="lg" onClick={onClose}>
          Done
        </Button>
      }
    />
  );
}
