"use client";

import { useState } from "react";
import type { OrderLeg } from "@/api/types";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OrderLegs } from "@/features/activity/OrderLegs";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { useMyPosts } from "@/features/feed/my-posts-context";
import { useQuotes } from "@/components/session/LivePricesProvider";
import { formatUsd } from "@/lib/format";
import { basketShareText } from "@/lib/share";
import { GasFree } from "./GasFree";
import { ShareTradeButton } from "./ShareTradeButton";
import { TradeDoneVisual } from "./TradeDoneVisual";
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
  /** The filled order's stocks, listed so the result is the order and not the basket's history. */
  legs?: OrderLeg[];
};

// Success screen for a buy or sell, with an optional note that goes out with the trade.
export function BoughtDialog({ open, onClose, basketName, amount, stockCount, repeats, side = "Buy", basketId, orderId, legs = [] }: BoughtDialogProps) {
  const [note, setNote] = useState("");
  const { share } = useMyPosts();
  const sold = side === "Sell";
  const shareText = basketShareText(basketName, stockCount, sold ? "sold" : "own");
  const filled = legs.filter((l) => l.shares && l.price);
  const quotes = useQuotes();
  const names = Object.fromEntries(filled.flatMap((l) => (quotes[l.ticker]?.name ? [[l.ticker, quotes[l.ticker].name as string]] : [])));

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
      visual={filled.length ? <TradeDoneVisual tickers={filled.map((l) => l.ticker)} /> : undefined}
      title={sold ? `Sold ${formatUsd(amount)} of ${basketName}` : `You own ${basketName}`}
      description={
        sold ? "The cash is back in your balance." : `${formatUsd(amount)} spread across ${stockCount} stocks.${repeats ? ` Your next ${formatUsd(amount)} goes in on ${repeats}.` : ""}`
      }
      // The amount is already in the line above and in the stocks below, so the rows only add what those don't say.
      details={[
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
      {filled.length && orderId ? (
        <div className="flex w-full flex-col gap-2 text-left">
          <OrderLegs title={sold ? "What you sold" : "What you got"} legs={filled} names={names} />
          <ButtonLink href={`/activity/${encodeURIComponent(`order:${orderId}`)}`} variant="ghost" onClick={close}>
            View order details
          </ButtonLink>
        </div>
      ) : null}
      {basketId && orderId ? <TradeNoteField value={note} onChange={setNote} side={side} /> : null}
    </StatusDialog>
  );
}
