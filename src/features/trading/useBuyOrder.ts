"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import type { Cadence } from "@/api/types";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useToast } from "@/components/toasts/useToast";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible, useSignedIn } from "@/hooks/useSignedIn";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { isPending, placeOrder, startRecurring } from "@/services/client/orders";
import { useTradingGate } from "./trading-gate-context";

type BuyOrderOptions = {
  basketId: string;
  balance: number;
  minAmount: number;
  initialAmount?: number;
  initialFrequency?: string;
  /** The creator fee this screen shows, sent with buys. */
  creatorFeeBps?: number;
};

const CADENCE: Record<string, Cadence> = { Monday: "weekly", "1st of the month": "monthly" };

// One buy or sell against the backend: amount, how often, then processing → done, still processing, or failed.
export function useBuyOrder({ basketId, balance, minAmount, initialAmount = 5, initialFrequency = "once", creatorFeeBps = 0 }: BuyOrderOptions) {
  const flow = useFlow<"idle" | "processing" | "bought" | "pending" | "failed">("idle");
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const allowed = useTradingGate();
  const [amount, setAmount] = useState(String(initialAmount));
  const [frequency, setFrequency] = useState(initialFrequency);
  const [orderId, setOrderId] = useState<string>();
  const [error, setError] = useState<string>();
  const signedIn = useSignedIn();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const value = parseFloat(amount) || 0;

  async function submit(side: "Buy" | "Sell" = "Buy") {
    if (!signedIn) return signIn();
    if (!allowed()) return;
    flow.setStep("processing");
    try {
      // Selling everything you hold sends "all", so rounding never leaves dust behind.
      const all = side === "Sell" && Math.abs(value - balance) < 0.01;
      track("order_started", { kind: side === "Sell" ? "sell" : "buy", basketId, amount: value });
      const order = await placeOrder({ kind: side === "Sell" ? "sell" : "buy", basketId, amount: all ? "all" : value, ...(side === "Sell" ? {} : { creatorFeeBps }) }, keys);
      setOrderId(order.id);
      track(`order_${order.status === "created" ? "submitted" : order.status}`, { kind: order.kind, basketId, amount: value });
      if (order.status === "failed") throw new Error(order.failureReason ?? "Nothing was charged. Try again in a moment.");
      // The buy is done either way: a repeat that couldn't be set up is its own message, never "your order failed".
      if (side === "Buy" && CADENCE[frequency]) {
        await startRecurring(basketId, value, CADENCE[frequency])
          .then(() => track("recurring_started", { basketId, amount: value, cadence: CADENCE[frequency] }))
          .catch(() => toast({ kind: "err", title: "Couldn’t set up the recurring buy", description: "Your buy went through. Set up the recurring buy again from the basket." }));
      }
      flow.setStep(isPending(order) ? "pending" : "bought");
    } catch (e) {
      setError(isNotEligible(e) ? NOT_ELIGIBLE.description : errorMessage(e, "Nothing was charged. Try again in a moment."));
      flow.setStep("failed");
    } finally {
      router.refresh();
    }
  }

  return {
    flow,
    amount,
    setAmount,
    frequency,
    setFrequency,
    value,
    orderId,
    error,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
  };
}

export type BuyOrder = ReturnType<typeof useBuyOrder>;
