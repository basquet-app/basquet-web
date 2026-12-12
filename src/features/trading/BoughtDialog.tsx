"use client";

import { useState } from "react";
import type { OrderLeg } from "@/api/types";
import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { ShareToXButton } from "@/components/social/ShareToXButton";
import { Button } from "@/components/ui/Button";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { shortDay } from "@/lib/time-ago";
import { Icon } from "@/components/ui/Icon";
import { useQuotes } from "@/components/session/LivePricesProvider";
import { formatUsd } from "@/lib/format";
import { nextRunDay } from "@/lib/next-run";
import { basketShareText } from "@/lib/share";
import { CADENCE, frequencyCta } from "./frequencies";
import { ShareTradeButton } from "./ShareTradeButton";
import { TradeDoneVisual } from "./TradeDoneVisual";
import { TradeReceipt } from "./receipt/TradeReceipt";

type BoughtDialogProps = {
  open: boolean;
  onClose: () => void;
  basketName: string;
  amount: number;
  stockCount: number;
  repeats?: string;
  side?: "Buy" | "Sell";
  nextRunAt?: string;
  scheduleFailed?: boolean;
  retrySchedule?: () => void;
  retrying?: boolean;
  basketId?: string;
  orderId?: string;
  txHash?: string | null;
  preview?: boolean;
  /** The filled order's stocks, listed so the result is the order and not the basket's history. */
  legs?: OrderLeg[];
};

// Success screen for a buy or sell, with an optional note that goes out with the trade.
export function BoughtDialog(props: BoughtDialogProps) {
  return props.open ? <ReceiptContent key={props.orderId} {...props} /> : null;
}

function ReceiptContent({ open, onClose, basketName, amount, stockCount, repeats, nextRunAt, scheduleFailed, retrySchedule, retrying, side = "Buy", basketId, orderId, txHash, preview, legs = [] }: BoughtDialogProps) {
  const [sharing, setSharing] = useState(false);
  const [note, setNote] = useState("");
  const [postId, setPostId] = useState<string>();
  const sold = side === "Sell";
  const shareText = basketShareText(basketName, stockCount, sold ? "sold" : "own");
  const filled = legs.filter((l) => l.shares && l.price);
  const showReceipt = filled.length > 0 && (orderId || preview);
  const quotes = useQuotes();
  const cadence = repeats ? CADENCE[repeats] : undefined;
  const names = Object.fromEntries(filled.flatMap((l) => (quotes[l.ticker]?.name ? [[l.ticker, quotes[l.ticker].name as string]] : [])));

  const close = onClose;
  if (sharing && basketId && orderId) {
    return (
      <StatusDialog
        open onClose={close} kind="info" icon="share" pinActions
        title="Share your trade"
        description="Post your trade and optional note to Feed, or open the X composer."
        actions={<>
          <Button variant="tertiary" onClick={() => setSharing(false)}>Back</Button>
          <Button onClick={close}>Done</Button>
        </>}
      >
        <ShareTradeButton
          trade={{ basketId, orderId, action: sold ? "Sold" : "Bought", body: note }}
          text={shareText}
          onNote={setNote}
          postId={postId}
          onPosted={setPostId}
        />
      </StatusDialog>
    );
  }
  return (
    <StatusDialog
      open={open}
      onClose={close}
      pinActions
      kind="ok"
      icon="check"
      visual={sold ? (
        <span aria-hidden className="cash-return"><span>$</span><Icon name="wallet" size={34} /></span>
      ) : cadence ? (
        <svg className="plan-check" aria-hidden viewBox="0 0 64 64" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <rect x="8" y="10" width="48" height="46" rx="7" />
          <path d="M19 6v10m26-10v10M8 23h48" />
          <g><rect x="10" y="25" width="44" height="29" rx="4" fill="currentColor" /><path d="M23 39l6 6 12-12" className="stroke-canvas" /></g>
        </svg>
      ) : filled.length ? <TradeDoneVisual tickers={filled.map((l) => l.ticker)} /> : undefined}
      title={sold ? `Sold ${formatUsd(amount)} of ${basketName}` : `Bought ${formatUsd(amount)} of ${basketName}`}
      description={sold ? "The cash is back in your balance." : `Spread across ${stockCount} stocks, gas\u2011free.${cadence ? ` Next ${formatUsd(amount)} goes in ${nextRunAt ? shortDay(nextRunAt) : nextRunDay(cadence)}.` : ""}`}
      actions={
        <>
          {basketId && !orderId && <ShareToXButton size="lg" text={shareText} path={`/baskets/${basketId}`} />}
          {basketId && orderId && (
            <Button variant="tertiary" size="lg" icon="share" onClick={() => setSharing(true)}>Share</Button>
          )}
          <Button size="lg" onClick={close}>
            Done
          </Button>
        </>
      }
    >
      {showReceipt || txHash ? (
        <div className="flex w-full flex-col gap-2 text-left">
          {showReceipt && <TradeReceipt amount={amount} basketName={basketName} legs={filled} names={names} sold={sold} repeats={repeats ? frequencyCta(repeats) : undefined} />}
          <ExplorerLink hash={txHash} size="sm" />
        </div>
      ) : null}
      {scheduleFailed && (
        <div className="flex flex-col gap-2 text-small" role="status">
          <p>Buy complete. We couldn’t confirm the repeat schedule.</p>
          <Button variant="tertiary" size="sm" onClick={retrySchedule} loading={retrying}>Retry schedule only</Button>
        </div>
      )}
    </StatusDialog>
  );
}
