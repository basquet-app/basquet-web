"use client";

import { useState } from "react";
import { AmountInput } from "@/components/forms/AmountInput";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { formatUsdShort } from "@/lib/format";
import { onrampError, onrampQuick, startOnramp } from "@/services/client/onramp";

type CardDepositProps = { maxUsd: number; onStarted: () => void };

// Pay by card, Apple Pay or Google Pay on Coinbase's own page; the USDC lands in your wallet and shows in your balance.
export function CardDeposit({ maxUsd, onStarted }: CardDepositProps) {
  const quick = onrampQuick(maxUsd);
  const [amount, setAmount] = useState(String(quick[0] ?? ""));
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const value = parseFloat(amount) || 0;
  const tooMuch = value > maxUsd;

  async function pay() {
    // Opened now, while the click still counts, so the browser doesn't block it; filled in once the session is ready.
    const tab = window.open("", "_blank");
    setBusy(true);
    try {
      const url = await startOnramp(value);
      if (tab) tab.location.href = url;
      else window.location.assign(url);
      onStarted();
    } catch (error) {
      tab?.close();
      toast({ kind: "err", title: onrampError(error) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <AmountInput value={amount} onChange={setAmount} quick={quick} min={1} hideLabel note={tooMuch ? `Up to ${formatUsdShort(maxUsd)} at a time by card` : undefined} className="w-full px-0 pt-2 pb-1" />
      <Button size="lg" block icon="card" disabled={busy || value <= 0 || tooMuch} onClick={pay}>
        {busy ? "Opening Coinbase…" : `Pay ${formatUsdShort(value)} by card`}
      </Button>
      <p className="text-center text-small text-ink-2">Card, Apple Pay or Google Pay through Coinbase. The USDC lands in your wallet in a few minutes.</p>
    </div>
  );
}
