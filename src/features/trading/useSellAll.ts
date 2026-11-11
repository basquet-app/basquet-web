"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible } from "@/hooks/useSignedIn";
import { track } from "@/lib/observability/analytics";
import { placeOrder, type NewOrder } from "@/services/client/orders";

// Confirm → selling → sold (or failed) for selling everything of a basket, or of one stock in it.
export function useSellAll(order: Omit<NewOrder, "amount">, onSold?: () => void) {
  const flow = useFlow<"idle" | "confirm" | "selling" | "sold" | "failed">("idle");
  const [error, setError] = useState<string>();
  const [orderId, setOrderId] = useState<string>();
  const router = useRouter();

  async function confirm() {
    flow.setStep("selling");
    try {
      const placed = await placeOrder({ ...order, amount: "all" });
      setOrderId(placed.id);
      track(placed.status === "failed" ? "order_failed" : "order_filled", { kind: placed.kind, basketId: order.basketId });
      if (placed.status === "failed") throw new Error(placed.failureReason ?? "The sale didn’t go through. Nothing was sold.");
      if (onSold) {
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
