"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible } from "@/hooks/useSignedIn";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { isPending, placeOrder, type NewOrder } from "@/services/client/orders";
import { useTradingGate } from "./trading-gate-context";

// Confirm → selling → sold, still processing, or failed for selling everything of a basket, or of one stock in it.
export function useSellAll(order: Omit<NewOrder, "amount">, onSold?: () => void) {
  const flow = useFlow<"idle" | "confirm" | "selling" | "sold" | "pending" | "failed">("idle");
  const [keys] = useState(intentKeys);
  const [error, setError] = useState<string>();
  const [orderId, setOrderId] = useState<string>();
  const router = useRouter();
  const allowed = useTradingGate();

  async function confirm() {
    if (!allowed()) return flow.reset();
    flow.setStep("selling");
    try {
      track("order_started", { kind: order.kind, basketId: order.basketId });
      const placed = await placeOrder({ ...order, amount: "all" }, keys);
      setOrderId(placed.id);
      track(`order_${placed.status === "created" ? "submitted" : placed.status}`, { kind: placed.kind, basketId: order.basketId });
      if (placed.status === "failed") throw new Error(placed.failureReason ?? "The sale didn’t go through. Nothing was sold.");
      if (isPending(placed)) flow.setStep("pending");
      else if (onSold) {
        flow.reset();
        onSold();
      } else flow.setStep("sold");
    } catch (e) {
      setError(isNotEligible(e) ? NOT_ELIGIBLE.description : errorMessage(e, "The sale didn’t go through. Nothing was sold."));
      flow.setStep("failed");
    } finally {
      router.refresh();
    }
  }

  return { flow, error, orderId, confirm };
}
