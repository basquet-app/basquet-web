"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { Button, type ButtonProps } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { intentKeys } from "@/lib/intent-keys";
import { rebalanceAll } from "@/services/client/orders";

type RebalanceButtonProps = Omit<ButtonProps, "onClick" | "loading"> & { basketIds: string[] };

// Puts every basket you hold back to its target weights, each as its own order.
export function RebalanceButton({ basketIds, ...button }: RebalanceButtonProps) {
  const [busy, setBusy] = useState(false);
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const router = useRouter();

  async function rebalance() {
    setBusy(true);
    try {
      await rebalanceAll(basketIds, keys);
      toast({ kind: "ok", title: "Rebalance queued", description: "Each basket goes back to its target weights. Gas-free." });
      router.refresh();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t rebalance", description: errorMessage(error) });
    } finally {
      setBusy(false);
    }
  }

  return <Button {...button} disabled={!basketIds.length || button.disabled} loading={busy} onClick={rebalance} />;
}
