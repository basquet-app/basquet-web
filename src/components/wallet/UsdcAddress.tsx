"use client";

import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { useWalletCheckWhileOpen } from "@/hooks/useWalletCheck";
import { shortAddress } from "@/lib/identity";
import { QrCode } from "./QrCode";

// Your address to send USDC to: the QR, the address's start and end, and Copy as the one main action with Share beside it.
// While it's open, arriving USDC is looked for.
export function UsdcAddress({ wallet, open = false }: { wallet: string | null; open?: boolean }) {
  const toast = useToast();
  useWalletCheckWhileOpen(open);
  if (!wallet) return <p className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</p>;
  const address = wallet;

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      toast({ kind: "ok", title: "Address copied" });
    } catch {
      toast({ kind: "err", title: "Couldn’t copy address", description: "Use the share button or scan the QR code." });
    }
  }

  // The share sheet where there is one (phones); elsewhere it copies, which is what sharing an address comes to.
  async function share() {
    if (typeof navigator.share !== "function") return copy();
    await navigator.share({ text: address }).catch(() => undefined);
  }

  return (
    <div className="flex w-full flex-col items-center gap-4">
      <QrCode value={address} label="Your Basquet wallet address as a QR code" />
      {/* Short on screen (0x1234…abcd); Copy and Share always give the full address. */}
      <button type="button" onClick={copy} className="text-lead font-medium tabular-nums hover:opacity-80">
        {shortAddress(address)}
      </button>
      <div className="flex w-full gap-2.5">
        <Button size="lg" icon="copy" onClick={copy} className="flex-1">
          Copy address
        </Button>
        <Button size="lg" variant="tertiary" icon="share" aria-label="Share address" onClick={share} />
      </div>
    </div>
  );
}
