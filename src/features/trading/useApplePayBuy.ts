"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { useCardLimit } from "@/hooks/useCardLimit";
import { formatUsdShort } from "@/lib/format";
import { openTopUp } from "@/lib/open-top-up";
import { track } from "@/lib/observability/analytics";

// Apple Pay in Buy: the money comes in through Coinbase checkout first, then the buy runs from the balance it lands in.
export function useApplePayBuy(active: boolean, onStarted: () => void) {
  const toast = useToast();
  const router = useRouter();
  const maxUsd = useCardLimit(active);
  const [paying, setPaying] = useState(false);

  async function pay(amount: number) {
    setPaying(true);
    try {
      track("deposit_started", { amount, from: "buy" });
      const funding = await openTopUp(amount);
      router.refresh();
      toast(
        funding.kind === "onramp"
          ? { kind: "ok", title: "Finish in Coinbase", description: `Your ${formatUsdShort(amount)} lands in a few minutes and we’ll notify you. Then tap Buy.` }
          : { kind: "ok", title: `${formatUsdShort(amount)} added`, description: "Tap Buy to use it." },
      );
      onStarted();
    } catch (error) {
      toast({ kind: "err", title: "Couldn’t start Apple Pay", description: errorMessage(error) });
    } finally {
      setPaying(false);
    }
  }

  return { maxUsd, paying, pay, overCap: (amount: number) => maxUsd !== null && amount > maxUsd };
}
