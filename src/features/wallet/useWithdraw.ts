"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { flushSync } from "react-dom";
import { errorMessage } from "@/api/client";
import { intentKeys } from "@/lib/intent-keys";
import { track } from "@/lib/observability/analytics";
import { withdraw, type Withdrawal } from "@/services/client/withdrawals";

const ADDRESS = /^0x[0-9a-fA-F]{40}$/;
export const MIN_WITHDRAWAL = 1;

// The withdraw form and its steps: fill in, confirm, sending, then sent, still on its way, or failed.
export function useWithdraw(cash: number) {
  const { signWithdrawal } = useAuth();
  const router = useRouter();
  const [keys] = useState(intentKeys);
  const [step, setStep] = useState<"form" | "confirm" | "signing" | "sending" | "sent" | "pending" | "failed">("form");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState<Withdrawal>();
  const [error, setError] = useState<string>();

  const value = Number(amount) || 0;
  // Cash to the cent can round up past the raw USDC balance; within half a cent of it sends "all".
  const max = Math.round(cash * 100) / 100;
  const all = value > 0 && Math.abs(value - cash) < 0.005;
  const addressError = to && !ADDRESS.test(to.trim()) ? "Enter a Base address: 0x followed by 40 letters and numbers" : undefined;
  const amountError = value > max ? `You have $${max.toFixed(2)} available` : amount && value < MIN_WITHDRAWAL ? `Minimum is $${MIN_WITHDRAWAL}` : undefined;
  const ready = ADDRESS.test(to.trim()) && value >= MIN_WITHDRAWAL && value <= max;

  async function send() {
    setStep("sending");
    setError(undefined);
    try {
      track("withdrawal_started", { amount: value });
      // Sending everything says "all", so rounding never leaves dust behind.
      const done = await withdraw({ to, amount: all ? "all" : value }, keys, async (message, address) => {
        // Release the native modal top layer before Privy opens its wallet prompt.
        flushSync(() => setStep("signing"));
        const signed = await signWithdrawal(message, address);
        setStep("sending");
        return signed;
      });
      setResult(done);
      if (done.status === "failed") setError(done.failureReason ?? undefined);
      track(done.status === "failed" ? "withdrawal_failed" : "withdrawal_sent", { amount: value });
      setStep(done.status === "sent" ? "sent" : done.status === "failed" ? "failed" : "pending");
      router.refresh();
    } catch (e) {
      track("withdrawal_failed", { amount: value });
      setError(errorMessage(e, "Nothing was sent. Try again in a moment."));
      setStep("failed");
    }
  }

  function reset() {
    setStep("form");
    setTo("");
    setAmount("");
    setResult(undefined);
    setError(undefined);
  }

  return { step, setStep, to, setTo, amount, setAmount, value, max, addressError, amountError, ready, send, reset, result, error };
}

export type WithdrawState = ReturnType<typeof useWithdraw>;
