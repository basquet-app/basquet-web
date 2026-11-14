"use client";

import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { QrCode } from "./QrCode";

// Paying in USDC means sending it here from any wallet or exchange, so the choice shows the address instead of a checkout.
export function UsdcAddress({ wallet }: { wallet: string | null }) {
  const toast = useToast();
  function copy() {
    if (!wallet) return;
    navigator.clipboard?.writeText(wallet).catch(() => undefined);
    toast({ kind: "ok", title: "Wallet address copied" });
  }
  if (!wallet) return <p className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</p>;
  return (
    <div className="flex flex-col gap-3 rounded-md bg-glass-2 p-4 shadow-hairline">
      <div className="flex justify-center py-1">
        <QrCode value={wallet} label="Your Basquet wallet address as a QR code" />
      </div>
      <p className="text-small text-ink-2">Send only USDC on Base to this address. Other tokens, or USDC on other networks, can be lost.</p>
      <p className="font-mono text-small break-all text-ink">{wallet}</p>
      <Button variant="secondary" size="lg" block icon="copy" onClick={copy}>
        Copy address
      </Button>
    </div>
  );
}
