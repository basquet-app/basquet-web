"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { errorMessage } from "@/api/client";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { useAuth } from "@/hooks/useAuth";
import { intentKeys } from "@/lib/intent-keys";
import { rebalanceAll } from "@/services/client/orders";

type RebalanceButtonProps = Omit<ButtonProps, "onClick" | "loading"> & { basketIds: string[]; basketNames?: Record<string, string> };

// Puts every basket you hold back to its target weights, each as its own order; it sells and buys, so it asks first.
export function RebalanceButton({ basketIds, basketNames, ...button }: RebalanceButtonProps) {
  const [receipts, setReceipts] = useState<{ basketId: string; hash: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const router = useRouter();
  const { signTrade } = useAuth();
  const count = basketIds.length === 1 ? "your basket" : `your ${basketIds.length} baskets`;

  async function rebalance() {
    setAsking(false);
    setBusy(true);
    try {
      const orders = await rebalanceAll(basketIds, keys, signTrade);
      const filled = orders.filter((o) => o.status === "filled");
      const links = filled.flatMap((o) => o.txHash ? [{ basketId: o.basketId, hash: o.txHash }] : []);
      setReceipts(links);
      if (orders.some((o) => o.status === "failed")) {
        toast({ kind: "err", title: "Some baskets couldn’t rebalance", description: "Check Activity for each order’s status." });
      } else if (!links.length) {
        toast({ kind: "ok", title: filled.length === orders.length ? "Rebalanced" : "Rebalance queued", description: "No network fees." });
      }
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t rebalance", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button {...button} disabled={!basketIds.length || button.disabled} loading={busy} onClick={() => setAsking(true)} />
      {receipts.length > 0 && (
        <StatusDialog
          open
          onClose={() => setReceipts([])}
          kind="info"
          icon="swap"
          title="Rebalance receipts"
          description="Completed transactions are listed below. Check Activity for all orders."
          actions={<Button size="lg" onClick={() => setReceipts([])}>Done</Button>}
        >
          <ul className="w-full divide-y divide-line">
            {receipts.map(({ basketId, hash }) => (
              <li key={basketId} className="flex flex-wrap items-center justify-between gap-2 py-3 text-control">
                <span className="wrap-anywhere">{basketNames?.[basketId] ?? basketId}</span>
                <ExplorerLink hash={hash} size="inline" context={basketNames?.[basketId] ?? basketId} />
              </li>
            ))}
          </ul>
        </StatusDialog>
      )}
      <StatusDialog
        open={asking}
        onClose={() => setAsking(false)}
        kind="ok"
        icon="swap"
        title="Rebalance now?"
        description={`This sells and buys inside ${count} to bring each back to its target weights. No network fees.`}
        actions={
          <>
            <Button size="lg" variant="tertiary" onClick={() => setAsking(false)}>
              Cancel
            </Button>
            <Button size="lg" onClick={rebalance}>
              Rebalance
            </Button>
          </>
        }
      />
    </>
  );
}
