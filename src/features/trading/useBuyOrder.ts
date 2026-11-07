"use client";

import { useState } from "react";
import { useFlow } from "@/hooks/useFlow";
import { simulateRequest } from "@/lib/simulate";

type BuyOrderOptions = {
  balance: number;
  minAmount: number;
  initialFrequency?: string;
};

export function useBuyOrder({ balance, minAmount, initialFrequency = "once" }: BuyOrderOptions) {
  const flow = useFlow<"idle" | "processing" | "bought">("idle");
  const [amount, setAmount] = useState("25");
  const [frequency, setFrequency] = useState(initialFrequency);
  const value = parseFloat(amount) || 0;

  async function submit() {
    flow.setStep("processing");
    await simulateRequest(2200);
    flow.setStep("bought");
  }

  return {
    flow,
    amount,
    setAmount,
    frequency,
    setFrequency,
    value,
    invalid: value < minAmount || value > balance,
    repeats: frequency === "once" ? undefined : frequency,
    submit,
  };
}

export type BuyOrder = ReturnType<typeof useBuyOrder>;
