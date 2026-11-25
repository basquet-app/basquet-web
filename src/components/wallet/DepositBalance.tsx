"use client";

import { useEffect, useState } from "react";
import { Skeleton } from "@/components/data-display/Skeleton";
import { LiveDot } from "@/components/ui/LiveDot";
import { Money } from "@/components/ui/Money";
import { WALLET_CHECK_MS } from "@/hooks/useWalletCheck";
import { cashBalance } from "@/services/client/account";

// What you have now, read again every 30 s while Deposit is open, so USDC that lands shows up here by itself.
export function DepositBalance({ open }: { open: boolean }) {
  const [cash, setCash] = useState<number | null>(null);
  useEffect(() => {
    if (!open) return;
    const read = () => cashBalance().then(setCash).catch(() => undefined);
    void read();
    const timer = setInterval(read, WALLET_CHECK_MS);
    return () => clearInterval(timer);
  }, [open]);
  return (
    <div className="flex w-full flex-col gap-1.5 text-left">
      <p className="text-small text-ink-2">Cash balance</p>
      {cash === null ? <Skeleton className="h-10 w-32" /> : <Money value={cash} className="text-display font-semibold" />}
      <p className="flex items-center gap-2 text-small text-ink-2">
        <LiveDot />
        Watching for your USDC
      </p>
    </div>
  );
}
