"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { Dialog } from "@/components/dialogs/Dialog";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { intentKeys } from "@/lib/intent-keys";
import { placeOrder } from "@/services/client/orders";
import type { WeightPair } from "@/types/rebalance";
import { WeightBars } from "./WeightBars";

type RebalanceDialogProps = {
  open: boolean;
  onClose: () => void;
  basketId: string;
  basketName: string;
  rows: WeightPair[];
  title: string;
  description: string;
  /** Set when accepting the maker's new weights; otherwise the holder's own target. */
  targetVersion?: number;
};

// Shows the mix now against the target before anything trades; confirming sells and buys back inside this one basket.
export function RebalanceDialog({ open, onClose, basketId, basketName, rows, title, description, targetVersion }: RebalanceDialogProps) {
  const [busy, setBusy] = useState(false);
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const router = useRouter();

  async function confirm() {
    setBusy(true);
    try {
      const order = await placeOrder({ kind: "rebalance", basketId, targetVersion }, keys);
      toast(
        order.status === "failed"
          ? { kind: "err", title: "Couldn’t rebalance", description: order.failureReason ?? `${basketName} wasn’t changed.` }
          : { kind: "ok", title: order.status === "filled" ? `${basketName} is back on target` : "Rebalancing", description: order.status === "filled" ? undefined : "It finishes in a minute. Your portfolio updates when it’s done." },
      );
      onClose();
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t rebalance", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onClose={onClose} label={title} dismissible={!busy}>
      <h2 className="text-status">{title}</h2>
      <p className="text-center text-ink-2">{description}</p>
      <WeightBars rows={rows} />
      <Button size="lg" block loading={busy} onClick={confirm} className="mt-2">
        Rebalance {basketName}
      </Button>
    </Dialog>
  );
}
