"use client";

import { useSigners } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { api } from "@/api/browser";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { PRIVY_POLICY_ID, PRIVY_SIGNER_ID } from "@/constants/env";
import { TRADING_OFF } from "@/constants/copy";
import { track } from "@/lib/observability/analytics";
import { report } from "@/lib/observability/report";
import { basquetSigner } from "./basquet-signer";

// One-time approval: adds Basquet's key to the person's wallet as a signer, so the backend can place the trades they ask for
// (and their recurring buys) while the app is closed. Then the backend re-reads the wallet from Privy.
export function TurnOnTrading({ wallet }: { wallet: string | null }) {
  const { addSigners } = useSigners();
  const router = useRouter();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  // Once the key is on the wallet, a retry only repeats the backend sync.
  const added = useRef(false);

  async function turnOn() {
    if (!wallet) return toast({ kind: "err", title: TRADING_OFF.noWallet });
    setBusy(true);
    try {
      track("trading_on_started");
      if (!added.current) await addSigners({ address: wallet, signers: [basquetSigner(PRIVY_SIGNER_ID, PRIVY_POLICY_ID)] });
      added.current = true;
      await api("/me/wallet/sync", { method: "POST" });
      track("trading_on_succeeded");
      router.refresh();
    } catch (error) {
      report(error, { step: added.current ? "wallet_sync" : "add_signer" });
      track("trading_on_failed", { step: added.current ? "wallet_sync" : "add_signer" });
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
