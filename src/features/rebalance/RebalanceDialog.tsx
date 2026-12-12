"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, errorMessage } from "@/api/client";
import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { Dialog } from "@/components/dialogs/Dialog";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { formatUsd } from "@/lib/format";
import { intentKeys } from "@/lib/intent-keys";
import { describeTrades, rebalancePreview } from "@/lib/rebalance-preview";
import { placeOrder } from "@/services/client/orders";
import type { WeightPair } from "@/types/rebalance";
import { WeightBars } from "./WeightBars";

type RebalanceDialogProps = {
  open: boolean;
  onClose: () => void;
  basketId: string;
  basketName: string;
  rows: WeightPair[];
  /** What your part of the basket is worth, for the rough trade amounts. */
  value: number;
  title: string;
  description: string;
  /** Set when accepting the maker's new weights; otherwise the holder's own target. */
  targetVersion?: number;
};

// Shows the mix now against the target and roughly what each stock sells or buys before anything trades; confirming sells and
// buys back inside this one basket.
export function RebalanceDialog({ open, onClose, basketId, basketName, rows, value, title, description, targetVersion }: RebalanceDialogProps) {
  const [completed, setCompleted] = useState<{ txHash?: string | null }>();
  const [busy, setBusy] = useState(false);
  const [keys] = useState(intentKeys);
  const { signTrade } = useAuth();
  const toast = useToast();
  const router = useRouter();
  const trades = rebalancePreview(rows, value);
  const moving = trades.filter((t) => t.side === "sell").reduce((sum, t) => sum + t.amount, 0);
  const traded = describeTrades(trades, formatUsd, true);

  async function confirm() {
    setBusy(true);
    try {
      const order = await placeOrder({ kind: "rebalance", basketId, targetVersion }, keys, { sign: signTrade });
      const filled = order.status === "filled";
      toast(
        order.status === "failed"
          ? { kind: "err", title: "Couldn’t rebalance", description: order.failureReason ?? `${basketName} wasn’t changed.` }
          : { kind: "ok", title: filled ? `${basketName} is back on target` : "Rebalancing", description: filled ? (traded ? `We ${traded}.` : undefined) : "It finishes in a minute. Your portfolio updates when it’s done." },
      );
      if (filled) setCompleted({ txHash: order.txHash });
      else onClose();
      router.refresh();
    } catch (error) {
      // Nothing to trade is good news: the drift shown was older than the backend's prices.
      if (error instanceof ApiError && error.code === "on_target") {
        toast({ kind: "ok", title: "Already close enough, nothing traded", description: `${basketName} is within $1 of its target.` });
        onClose();
        router.refresh();
      } else toast({ kind: "err", title: "Couldn’t rebalance", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  const close = () => {
    setCompleted(undefined);
    onClose();
  };
  return (
    <Dialog open={open} onClose={close} label={completed ? "Rebalanced" : title} dismissible={!busy}>
      <h2 className="text-status">{completed ? "Rebalanced" : title}</h2>
      <p className="text-center text-ink-2">{completed ? `${basketName} was rebalanced to these targets.` : description}</p>
      <WeightBars
        rows={completed ? rows.map((r) => ({ ...r, actualBps: r.targetBps })) : rows}
        trades={completed ? undefined : trades}
        nowLabel={completed ? "target" : "now"}
        targetOnly={Boolean(completed)}
      />
      <ExplorerLink hash={completed?.txHash} size="sm" />
      {completed ? <Button size="lg" block onClick={close}>Done</Button> : <>
      <p className="w-full border-t border-line pt-3 text-small text-ink-2">
        {trades.length ? `About ${formatUsd(moving)} moves between stocks. Amounts are estimates.` : "Your holding is small, so nothing needs to trade. Your basket just follows the new weights from here."}
      </p>
      <Button size="lg" block loading={busy} onClick={confirm} className="mt-2">
        Rebalance {basketName}
      </Button>
      </>}
    </Dialog>
  );
}
