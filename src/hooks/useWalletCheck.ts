"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { api } from "@/api/browser";

export const WALLET_CHECK_MS = 30_000;

// While your deposit address is on screen someone is expecting money: look for USDC that reached the wallet now and every
// 30 seconds, and reload the page's numbers once some is credited. Elsewhere deposits arrive through Privy's webhook.
export function useWalletCheckWhileOpen(open: boolean) {
  const router = useRouter();
  useEffect(() => {
    if (!open) return;
    const check = () =>
      api<{ credited: string }>("/me/wallet/refresh", { method: "POST" })
        .then(({ credited }) => (Number(credited) > 0 ? router.refresh() : undefined))
        .catch(() => undefined);
    void check();
    const timer = setInterval(check, WALLET_CHECK_MS);
    return () => clearInterval(timer);
  }, [open, router]);
}
