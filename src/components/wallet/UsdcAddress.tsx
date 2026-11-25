"use client";

import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { useWalletCheckWhileOpen } from "@/hooks/useWalletCheck";
import { shortAddress } from "@/lib/identity";
import { QrCode } from "./QrCode";

const TAGS = ["USDC", "Base network"];

// Your address to send USDC to: what to send and on which network, the QR, the address's start and end, and Copy as the one
// main action with Share beside it. While it's open, arriving USDC is looked for.
export function UsdcAddress({ wallet, open = false }: { wallet: string | null; open?: boolean }) {
  const toast = useToast();
  useWalletCheckWhileOpen(open);
  if (!wallet) return <p className="text-small text-ink-2">Your wallet is still being set up. Try again in a moment.</p>;
  const address = wallet;

  function copy() {
    navigator.clipboard?.writeText(address).catch(() => undefined);
    toast({ kind: "ok", title: "Address copied" });
  }

  // The share sheet where there is one (phones); elsewhere it copies, which is what sharing an address comes to.
  async function share() {
    if (typeof navigator.share !== "function") return copy();
    await navigator.share({ text: address }).catch(() => undefined);
  }

  return (
    <div className="flex w-full flex-col items-center gap-4 rounded-md bg-glass-2 p-5 shadow-hairline">
      <div className="flex w-full items-center justify-between gap-2">
        <span className="text-small font-medium text-ink-2">Your address</span>
        <span className="flex gap-1.5">
          {TAGS.map((tag) => (
            <span key={tag} className="rounded-full bg-glass-3 px-2.5 py-1 text-caption font-medium">
              {tag}
            </span>
          ))}
        </span>
      </div>
      <QrCode value={address} label="Your Basquet wallet address as a QR code" />
      {/* Short on screen (0x1234…abcd); Copy and Share always give the full address. */}
      <button type="button" onClick={copy} className="text-heading tabular-nums hover:opacity-80">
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
