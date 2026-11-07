"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { formatSignedUsd, formatUsd } from "@/lib/format";

type ConfirmSellDialogProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  loading?: boolean;
  basketName: string;
  stockCount: number;
  proceeds: number;
  gain: number;
};

export function ConfirmSellDialog({ open, onClose, onConfirm, loading, basketName, stockCount, proceeds, gain }: ConfirmSellDialogProps) {
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      dismissible={!loading}
      kind="warn"
      icon="alert"
      title={`Sell all of ${basketName}?`}
      description={`We’ll sell all ${stockCount} stocks at market price and move the cash to your balance. Your weekly buy stops too.`}
      details={[
        { label: "You’ll get about", value: formatUsd(proceeds) },
        { label: "Gain since you bought", value: formatSignedUsd(gain), emphasis: gain >= 0 ? "up" : "down" },
        { label: "Weekly buy", value: "Stops" },
      ]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose} disabled={loading}>
            Keep it
          </Button>
          <Button size="lg" variant="danger" onClick={onConfirm} loading={loading}>
            Sell all
          </Button>
        </>
      }
    />
  );
}
