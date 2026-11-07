"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useToast } from "@/components/toasts/useToast";
import { formatUsd } from "@/lib/format";

type GiftSentDialogProps = {
  open: boolean;
  onClose: () => void;
  to: string;
  amount: number;
  basketName: string;
};

export function GiftSentDialog({ open, onClose, to, amount, basketName }: GiftSentDialogProps) {
  const toast = useToast();
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="ok"
      icon="gift"
      title={`Gift sent to ${to}`}
      description={`We’ll let you know when they claim it. If it isn’t claimed in 30 days, the ${formatUsd(amount)} comes back to you.`}
      details={[{ label: "Gift", value: `${formatUsd(amount)} of ${basketName}` }, { label: "Expires", value: "In 30 days" }]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>Done</Button>
          <Button size="lg" icon="share" onClick={() => toast({ kind: "ok", title: "Gift link copied" })}>
            Share gift link
          </Button>
        </>
      }
    />
  );
}
