"use client";

import { useCreateWallet, usePrivy } from "@privy-io/react-auth";
import { useEffect, useRef } from "react";
import { report } from "@/lib/observability/report";

// Privy only makes the embedded wallet by itself when people sign in through its own modal. We sign in with our own
// email-code screen, so the wallet is made here, once, for anyone signed in who doesn't have one yet.
export function useEnsureWallet() {
  const { ready, authenticated, user } = usePrivy();
  const { createWallet } = useCreateWallet();
  const asked = useRef<string | null>(null);
  const userId = user?.id;
  const missing = ready && authenticated && !!userId && !user?.wallet;

  useEffect(() => {
    if (!missing || !userId || asked.current === userId) return;
    asked.current = userId;
    createWallet().catch((error: unknown) => {
      // Let a later visit try again, and make the failure visible: without a wallet nobody can add funds or trade.
      asked.current = null;
      report(error, { where: "create-wallet" });
    });
  }, [missing, userId, createWallet]);
}
