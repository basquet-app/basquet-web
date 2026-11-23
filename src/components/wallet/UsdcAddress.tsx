"use client";

import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { useWalletCheckWhileOpen } from "@/hooks/useWalletCheck";
import { QrCode } from "./QrCode";
import { TokenNetwork } from "./TokenNetwork";

// Paying in USDC means sending it here from any wallet or exchange: the token and network, the QR code, the full address on one
// line to check against what the exchange shows, then Share and Copy. While it's open, arriving USDC is looked for.
export function UsdcAddress({ wallet, open = false }: { wallet: string | null; open?: boolean }) {
  const toast = useToast();
  useWalletCheckWhileOpen(open);
  if (!wallet) return <p className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</p>;
  const address = wallet;

  function copy() {
    navigator.clipboard?.writeText(address).catch(() => undefined);
    toast({ kind: "ok", title: "Wallet address copied" });
  }

  // The share sheet where there is one (phones); elsewhere it copies, which is what sharing an address comes to.
  async function share() {
    if (typeof navigator.share !== "function") return copy();
    await navigator.share({ text: address }).catch(() => undefined);
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <TokenNetwork />
      <div className="flex flex-col gap-3 rounded-md bg-glass-2 p-4 shadow-hairline">
        <div className="flex justify-center py-1">
          <QrCode value={address} label="Your Basquet wallet address as a QR code" />
        </div>
        <div className="@container">
          <p className="text-center font-semibold text-fit-address tabular-nums select-all">{address}</p>
        </div>
        <div className="flex gap-2.5 [&>*]:flex-1">
          <Button variant="tertiary" size="lg" icon="share" onClick={share}>
            Share
          </Button>
          <Button variant="secondary" size="lg" icon="copy" aria-label="Copy address" onClick={copy}>
            Copy
          </Button>
        </div>
      </div>
      <p className="text-small text-ink-2">Send only USDC on Base to this address. Other tokens, or USDC on other networks, can be lost.</p>
    </div>
  );
}
