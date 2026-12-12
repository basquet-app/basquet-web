"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { OrderDto } from "@/api/types";
import { errorMessage } from "@/api/client";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible } from "@/hooks/useSignedIn";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { isPending, placeOrder, type NewOrder } from "@/services/client/orders";
import { useAuth } from "@/hooks/useAuth";
import { settlePause } from "./progress/useSettleSteps";

// Confirm → selling → sold, still processing, or failed for selling everything of a basket, or of one stock in it.
export function useSellAll(order: Omit<NewOrder, "amount">, onSold?: () => void) {
  const flow = useFlow<"idle" | "confirm" | "selling" | "sold" | "pending" | "failed">("idle");
  const [keys] = useState(intentKeys);
  const [error, setError] = useState<string>();
  const [result, setResult] = useState<OrderDto>();
  const [settled, setSettled] = useState(false);
  const router = useRouter();
  const { signTrade } = useAuth();

  async function confirm() {
    setSettled(false);
    flow.setStep("selling");
    try {
      track("order_started", { kind: order.kind, basketId: order.basketId });
      const placed = await placeOrder({ ...order, amount: "all" }, keys, { sign: signTrade });
      setResult(placed);
      track(`order_${placed.status === "created" ? "submitted" : placed.status}`, { kind: placed.kind, basketId: order.basketId });
      if (placed.status === "failed") throw new Error(placed.failureReason ?? "Nothing was sold. Try again in a moment.");
      if (!isPending(placed) && !onSold) {
        // Let the progress steps tick off for real before the receipt replaces them.
        setSettled(true);
        await settlePause();
      }
      if (isPending(placed)) flow.setStep("pending");
      else if (onSold) {
        flow.reset();
        onSold();
      } else flow.setStep("sold");
    } catch (e) {
      setError(isNotEligible(e) ? NOT_ELIGIBLE.description : errorMessage(e, "Nothing was sold. Try again in a moment."));
      flow.setStep("failed");
    } finally {
      router.refresh();
    }
  }

  return { flow, error, orderId: result?.id, txHash: result?.txHash, settled, confirm };
}
