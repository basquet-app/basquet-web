"use client";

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
};

export function ProcessingDialog({ open, onClose, basketName, amount, stockCount }: ProcessingDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="info"
      icon="basket"
      visual={<Spinner className="size-18 border-6 border-glass-3 border-t-lime border-r-glass-3" />}
      title={`Buying ${basketName}`}
      description="This takes a few seconds. You can close this, and we’ll let you know when it’s done."
      actions={<Button size="lg" variant="tertiary" onClick={onClose}>Close</Button>}
    >
      <ProgressSteps
        steps={[
          { label: `Payment confirmed · ${formatUsd(amount)}`, state: "done" },
          { label: `Splitting across ${stockCount} stocks`, state: "now" },
          { label: "Settling on Base", state: "todo" },
        ]}
      />
    </StatusDialog>
  );
}
