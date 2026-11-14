"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useToast } from "@/components/toasts/useToast";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { giftShareText } from "@/lib/share";
import { giftLink } from "@/services/client/gifts";

type GiftSentDialogProps = {
  open: boolean;
  onClose: () => void;
  to: string;
  amount: number;
  basketName: string;
  code: string;
};

export function GiftSentDialog({ open, onClose, to, amount, basketName, code }: GiftSentDialogProps) {
  const toast = useToast();
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="ok"
      icon="gift"
      title={to.startsWith("@") ? `Gift sent to ${to}` : "Your gift link is ready"}
      description={`We’ll let you know when they claim it. If it isn’t claimed in 30 days, the ${formatUsd(amount)} comes back to you.`}
      details={[{ label: "Gift", value: `${formatUsd(amount)} of ${basketName}` }, { label: "Expires", value: "In 30 days" }]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>Done</Button>
          <ShareToXButton size="lg" text={giftShareText(to, formatUsdShort(amount), basketName)} path={`/gift/${code}`} />
          <Button
            size="lg"
            icon="share"
            onClick={() => {
              navigator.clipboard?.writeText(giftLink(code)).catch(() => undefined);
              toast({ kind: "ok", title: "Gift link copied" });
            }}
          >
            Share gift link
          </Button>
        </>
      }
    />
  );
}
