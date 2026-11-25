"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { NO_NETWORK_FEE, PRICE_LIMIT_NOTE } from "@/constants/order-copy";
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
      description={`We’ll sell all ${stockCount} stocks at market price and move the cash to your balance.`}
      details={[
        { label: "You’ll get about", value: formatUsd(proceeds) },
        { label: "Gain since you bought", value: formatSignedUsd(gain), emphasis: gain >= 0 ? "up" : "down" },
        { label: "Network fee", value: NO_NETWORK_FEE },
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
    >
      <p className="px-2 text-center text-caption text-ink-3">{PRICE_LIMIT_NOTE}</p>
    </StatusDialog>
  );
}
