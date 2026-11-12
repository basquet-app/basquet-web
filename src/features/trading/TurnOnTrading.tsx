"use client";

import { useSigners } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/api/browser";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { PRIVY_SIGNER_ID } from "@/constants/env";
import { TRADING_OFF } from "@/constants/copy";

// One-time approval: adds Basquet's key to the person's wallet as a signer, so the backend can place the trades they ask for
// (and their recurring buys) while the app is closed. Then the backend re-reads the wallet from Privy.
export function TurnOnTrading({ wallet }: { wallet: string | null }) {
  const { addSigners } = useSigners();
  const router = useRouter();
  const toast = useToast();
  const [busy, setBusy] = useState(false);

  async function turnOn() {
    if (!wallet) return toast({ kind: "err", title: TRADING_OFF.noWallet });
    setBusy(true);
    try {
      await addSigners({ address: wallet, signers: [{ signerId: PRIVY_SIGNER_ID, policyIds: [] }] });
      await api("/me/wallet/sync", { method: "POST" });
      router.refresh();
    } catch {
      toast({ kind: "err", title: TRADING_OFF.failed });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <Button size="lg" block icon="zap" onClick={turnOn} loading={busy}>
        {TRADING_OFF.action}
      </Button>
      <p className="text-center text-small text-ink-2">{TRADING_OFF.detail}</p>
    </div>
  );
}
