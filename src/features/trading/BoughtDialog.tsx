"use client";

import { useState } from "react";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useMyPosts } from "@/features/feed/my-posts-context";
import { formatUsd } from "@/lib/format";
import { basketShareText } from "@/lib/share";
import { GasFree } from "./GasFree";
import { ShareTradeButton } from "./ShareTradeButton";
import { TradeNoteField } from "./TradeNoteField";

type BoughtDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  repeats?: string;
  side?: "Buy" | "Sell";
  /** When set with the order, closing shares the trade (and any note) to Feed. */
  basketId?: string;
  orderId?: string;
};

// Success screen for a buy or sell, with an optional note that goes out with the trade.
export function BoughtDialog({ open, onClose, basketName, amount, stockCount, repeats, side = "Buy", basketId, orderId }: BoughtDialogProps) {
  const [note, setNote] = useState("");
  const { share } = useMyPosts();
  const sold = side === "Sell";
  const shareText = basketShareText(basketName, stockCount, sold ? "sold" : "own");

  function close() {
    if (basketId && orderId) share({ basketId, orderId, action: sold ? "Sold" : "Bought", body: note.trim() });
    setNote("");
    onClose();
  }

  return (
    <StatusDialog
      open={open}
      onClose={close}
      kind="ok"
      icon="check"
      title={sold ? `Sold ${formatUsd(amount)} of ${basketName}` : `You own ${basketName}`}
      description={
        sold ? "The cash is back in your balance." : `Your ${formatUsd(amount)} is spread across ${stockCount} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`
      }
      details={[
        { label: "Amount", value: formatUsd(amount) },
        ...(sold ? [] : [{ label: "Repeats", value: repeats ? `Every ${repeats}` : "One time" }]),
        { label: "Network fee", value: <GasFree /> },
      ]}
      actions={
        <>
          {basketId && orderId ? (
            <ShareTradeButton size="lg" trade={{ basketId, orderId, action: sold ? "Sold" : "Bought", body: note.trim() }} text={note.trim() || shareText} fallbackPath={`/baskets/${basketId}`} />
          ) : basketId ? (
            <ShareToXButton size="lg" text={shareText} path={`/baskets/${basketId}`} />
          ) : null}
          <Button size="lg" onClick={close}>
            Done
          </Button>
        </>
      }
    >
      {basketId && orderId ? <TradeNoteField value={note} onChange={setNote} side={side} /> : null}
    </StatusDialog>
  );
}
