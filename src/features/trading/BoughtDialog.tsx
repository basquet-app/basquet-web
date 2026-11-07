"use client";

import { useState } from "react";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useMyPosts } from "@/features/feed/my-posts-context";
import { formatUsd } from "@/lib/format";
import { GasFree } from "./GasFree";
import { TradeNoteField } from "./TradeNoteField";

type BoughtDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  repeats?: string;
  side?: "Buy" | "Sell";
  /** When set, closing shares the trade (and any note) to Feed. */
  basketId?: string;
};

// Success screen for a buy or sell, with an optional note that goes out with the trade.
export function BoughtDialog({ open, onClose, basketName, amount, stockCount, repeats, side = "Buy", basketId }: BoughtDialogProps) {
  const [note, setNote] = useState("");
  const { share } = useMyPosts();
  const sold = side === "Sell";

  function close() {
    if (basketId) share({ basketId, action: sold ? "Sold" : "Bought", body: note.trim() });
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
        sold ? "The cash is back in your balance." : `${formatUsd(amount)} bought across ${stockCount} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in ${repeats}.` : ""}`
      }
      details={[
        { label: "Amount", value: formatUsd(amount) },
        ...(sold ? [] : [{ label: "Repeats", value: repeats ? `Every ${repeats}` : "One time" }]),
        { label: "Network fee", value: <GasFree /> },
      ]}
      actions={
        <>
          <Button size="lg" variant="secondary" leading={<BrandIcon name="x" size={16} />}>
            Share to X
          </Button>
          <Button size="lg" onClick={close}>
            Done
          </Button>
        </>
      }
    >
      {basketId ? <TradeNoteField value={note} onChange={setNote} side={side} /> : null}
    </StatusDialog>
  );
}
