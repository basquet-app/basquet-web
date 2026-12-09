"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import type { OrderDto } from "@/api/types";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useToast } from "@/components/toasts/useToast";
import { useFlow } from "@/hooks/useFlow";
import { useAuth } from "@/hooks/useAuth";
import { isNotEligible, useSignedIn } from "@/hooks/useSignedIn";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { isPending, placeOrder, startRecurring } from "@/services/client/orders";
import { CADENCE } from "./frequencies";
import { useTradingGate } from "./trading-gate-context";

type BuyOrderOptions = {
  basketId: string;
  balance: number;
  minAmount: number;
  initialAmount?: number;
  initialFrequency?: string;
  /** The creator fee this screen shows, sent with buys. */
  creatorFeeBps?: number;
  /** Sells just this stock's part of the basket. */
  ticker?: string;
};

// Long enough for the last progress steps to tick, one after the other, before the success screen replaces them.
const SETTLE_MS = 900;

// One buy or sell against the backend: amount, how often, then processing → done, still processing, or failed.
export function useBuyOrder({ basketId, balance, minAmount, initialAmount = 5, initialFrequency = "once", creatorFeeBps = 0, ticker }: BuyOrderOptions) {
  const flow = useFlow<"idle" | "processing" | "bought" | "pending" | "failed">("idle");
  const [keys] = useState(intentKeys);
  const toast = useToast();
  const allowed = useTradingGate();
  const { signTrade } = useAuth();
  const [amount, setAmount] = useState(String(initialAmount));
  const [frequency, setFrequency] = useState(initialFrequency);
  const [placed, setPlaced] = useState<OrderDto>();
  const [error, setError] = useState<string>();
  // True once the order is through, while the progress steps tick to the end before the success screen opens.
  const [settled, setSettled] = useState(false);
  const signedIn = useSignedIn();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const value = parseFloat(amount) || 0;

  async function submit(side: "Buy" | "Sell" = "Buy") {
    if (!signedIn) return signIn();
    // Only a recurring buy needs Basquet's key (it runs while you're away); a one-off trade is signed here.
    if (side === "Buy" && CADENCE[frequency] && !allowed()) return;
    setSettled(false);
    flow.setStep("processing");
    try {
      // Selling everything you hold sends "all", so rounding never leaves dust behind.
      const all = side === "Sell" && Math.abs(value - balance) < 0.01;
      const kind = side === "Buy" ? "buy" : ticker ? "sell_stock" : "sell";
      track("order_started", { kind, basketId, amount: value });
      const order = await placeOrder({ kind, basketId, ticker, amount: all ? "all" : value, ...(side === "Sell" ? {} : { creatorFeeBps }) }, keys, { sign: signTrade });
      setPlaced(order);
      track(`order_${order.status === "created" ? "submitted" : order.status}`, { kind: order.kind, basketId, amount: value });
      if (order.status === "failed") throw new Error(order.failureReason ?? "Nothing was charged. Try again in a moment.");
      // The buy is done either way: a repeat that couldn't be set up is its own message, never "your order failed".
      if (side === "Buy" && CADENCE[frequency]) {
        await startRecurring(basketId, value, CADENCE[frequency])
          .then(() => track("recurring_started", { basketId, amount: value, cadence: CADENCE[frequency] }))
          .catch(() => toast({ kind: "err", title: "Couldn’t set up the recurring buy", description: "Your buy went through. Set up the recurring buy again from the basket." }));
      }
      if (!isPending(order)) {
        setSettled(true);
        await new Promise((resolve) => setTimeout(resolve, SETTLE_MS));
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
    settled,
    orderId: placed?.id,
    /** What filled, stock by stock, once the order is done. */
    legs: placed?.legs,
    error,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
  };
}

export type BuyOrder = ReturnType<typeof useBuyOrder>;
