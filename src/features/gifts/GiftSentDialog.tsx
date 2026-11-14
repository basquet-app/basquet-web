"use client";

import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useShareLink } from "@/hooks/useShareLink";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { formatUsd, formatUsdShort } from "@/lib/format";
import { giftShareText, isEmailRecipient } from "@/lib/share";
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
  const shareUrl = useShareLink();
  const byEmail = isEmailRecipient(to);
  return (
    <StatusDialog
      open={open}
      onClose={onClose}
      kind="ok"
      icon="gift"
      title={to.startsWith("@") || byEmail ? `Gift sent to ${to}` : "Your gift link is ready"}
      description={byEmail ? "We emailed them a link. Only that email can claim it, within 30 days." : `${!to.startsWith("@") ? "Anyone with this link can claim it, so send it to one person, not in a public post. " : "We’ll let you know when they claim it. "}If it isn’t claimed in 30 days, the ${formatUsd(amount)} comes back to you.`}
      details={[{ label: "Gift", value: `${formatUsd(amount)} of ${basketName}` }, { label: "Expires", value: "In 30 days" }]}
      actions={
        <>
          <Button size="lg" variant="tertiary" onClick={onClose}>Done</Button>
          <ShareToXButton size="lg" text={giftShareText(to, formatUsdShort(amount), basketName)} path={`/gift/${code}`} />
          <Button
            size="lg"
            icon="share"
            onClick={() => shareUrl({ url: giftLink(code), title: "A gift on Basquet", text: giftShareText(to, formatUsdShort(amount), basketName), copied: "Gift link copied" })}
          >
            Share gift link
          </Button>
        </>
      }
    />
  );
}
