"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { StatusDialog } from "@/components/dialogs/StatusDialog";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import { intentKeys } from "@/lib/intent-keys";
import { rebalanceAll } from "@/services/client/orders";

type RebalanceButtonProps = Omit<ButtonProps, "onClick" | "loading"> & { basketIds: string[] };

// Puts every basket you hold back to its target weights, each as its own order; it sells and buys, so it asks first.
export function RebalanceButton({ basketIds, ...button }: RebalanceButtonProps) {
  const [busy, setBusy] = useState(false);
  const [asking, setAsking] = useState(false);
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const router = useRouter();
  const allowed = useTradingGate();
  const count = basketIds.length === 1 ? "your basket" : `your ${basketIds.length} baskets`;

  async function rebalance() {
    setAsking(false);
    setBusy(true);
    try {
      await rebalanceAll(basketIds, keys);
      toast({ kind: "ok", title: "Rebalance queued", description: "Each basket goes back to its target weights. No network fees." });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t rebalance", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Button {...button} disabled={!basketIds.length || button.disabled} loading={busy} onClick={() => allowed() && setAsking(true)} />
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
