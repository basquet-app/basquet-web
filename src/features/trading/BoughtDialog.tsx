"use client";

import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { formatUsd } from "@/lib/format";

type BoughtDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  repeats?: string;
};

export function BoughtDialog({ open, onClose, basketName, amount, stockCount, repeats }: BoughtDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="ok"
      icon="check"
      title={`You own ${basketName}`}
      description={`${formatUsd(amount)} bought across ${stockCount} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`}
      details={[
        { label: "Amount", value: formatUsd(amount) },
        { label: "Repeats", value: repeats ? `Every ${repeats}` : "One time" },
        { label: "Network fee", value: "$0.00 · Gas-free" },
      ]}
      actions={
        <>
          <Button size="lg" variant="secondary" leading={<BrandIcon name="x" size={16} />}>
            Share to X
          </Button>
          <Button size="lg" onClick={onClose}>
            Done
          </Button>
        </>
      }
    />
  );
}
