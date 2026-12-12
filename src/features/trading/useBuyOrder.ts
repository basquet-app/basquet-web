"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { errorMessage } from "@/api/client";
import type { OrderDto, RecurringDto } from "@/api/types";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useToast } from "@/components/toasts/useToast";
import { useFlow } from "@/hooks/useFlow";
import { useAuth } from "@/hooks/useAuth";
import { isNotEligible, useSignedIn } from "@/hooks/useSignedIn";
import { toMoney } from "@/api/mappers";
import { ORDER_LIMIT } from "@/lib/amount";
import { api } from "@/api/browser";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { isPending, placeOrder, startRecurring } from "@/services/client/orders";
import { CADENCE } from "./frequencies";
import { useTradingGate } from "./trading-gate-context";
import { settlePause } from "./progress/useSettleSteps";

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

// One buy or sell against the backend: amount, how often, then processing → done, still processing, or failed.
export function useBuyOrder({ basketId, balance, minAmount, initialAmount = 5, initialFrequency = "once", creatorFeeBps = 0, ticker }: BuyOrderOptions) {
  const flow = useFlow<"idle" | "processing" | "bought" | "pending" | "failed">("idle");
  const [keys] = useState(intentKeys);
  const [settled, setSettled] = useState(false);
  const toast = useToast();
  const allowed = useTradingGate();
  const { signTrade } = useAuth();
  const [amount, setAmount] = useState(String(initialAmount));
  const [frequency, setFrequency] = useState(initialFrequency);
  const [placed, setPlaced] = useState<OrderDto>();
  const [error, setError] = useState<string>();
  const [plan, setPlan] = useState<RecurringDto>();
  const [scheduleFailed, setScheduleFailed] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [busy, setBusy] = useState(false);
  const dismissed = useRef(false);
  const signedIn = useSignedIn();
  const router = useRouter();
  const signIn = useSignInPrompt();
  const value = parseFloat(amount) || 0;

  // A dropped response can hide a successful save. Check existing active plans before retrying.
  async function schedule(retry: boolean) {
    const cadence = CADENCE[frequency];
    try {
      const existing = retry ? (await api<{ recurring: RecurringDto[] }>("/recurring")).recurring.find(
        (r) => r.basketId === basketId && r.cadence === cadence && Number(r.amount) === value && r.status === "active"
      ) : undefined;
      const saved = existing ?? await startRecurring(basketId, value, cadence);
      setPlan(saved);
      setScheduleFailed(false);
      if (!existing) track("recurring_started", { basketId, amount: value, cadence });
    } catch {
      setScheduleFailed(true);
      toast({ kind: "err", title: "Couldn’t confirm the schedule", description: "Check recurring buys in Portfolio before trying again." });
    }
  }

  async function retrySchedule() {
    if (!scheduleFailed || retrying || !allowed()) return;
    setRetrying(true);
    await schedule(true);
    setRetrying(false);
    router.refresh();
  }

  async function submit(side: "Buy" | "Sell" = "Buy") {
    if (!signedIn) return signIn();
    // Only a recurring buy needs Basquet's key (it runs while you're away); a one-off trade is signed here.
    if (side === "Buy" && CADENCE[frequency] && !allowed()) return;
    if (busy || value < minAmount || value > balance || (side === "Buy" && value > ORDER_LIMIT)) return;
    dismissed.current = false;
    setBusy(true);
    setPlan(undefined);
    setScheduleFailed(false);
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
      if (side === "Buy" && CADENCE[frequency]) await schedule(false);
      // Let the progress steps tick off for real before the receipt replaces them.
      if (!isPending(order) && !dismissed.current) {
        setSettled(true);
        await settlePause();
      }
      if (!dismissed.current) flow.setStep(isPending(order) ? "pending" : "bought");
    } catch (e) {
      setError(isNotEligible(e) ? NOT_ELIGIBLE.description : errorMessage(e, "Nothing was charged. Try again in a moment."));
      if (!dismissed.current) flow.setStep("failed");
    } finally {
      setBusy(false);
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
    busy,
    settled,
    dismissProcessing: () => { dismissed.current = true; flow.reset(); },
    plan,
    scheduleFailed,
    retrying,
    retrySchedule,
    filledAmount: placed?.filled != null ? toMoney(placed.filled) : value,
    orderId: placed?.id,
    txHash: placed?.txHash,
    /** What filled, stock by stock, once the order is done. */
    legs: placed?.legs,
    error,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
  };
}

export type BuyOrder = ReturnType<typeof useBuyOrder>;
