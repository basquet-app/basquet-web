"use client";

import { useState } from "react";
import { errorMessage } from "@/api/client";
import { useToast } from "@/components/toasts/useToast";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { isNotEligible } from "@/hooks/useSignedIn";
import { shortDay } from "@/lib/time-ago";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import { setRecurringPaused, startRecurring } from "@/services/client/orders";
import type { AskPlan } from "./ask-replies";

type PlanState = "draft" | "review" | "saving" | "live" | "paused";

// A plan Ask drafted: nothing starts until you confirm, then it's a real recurring buy you can pause.
export function usePlan(plan: AskPlan, title: string) {
  const [state, setState] = useState<PlanState>("draft");
  const [saved, setSaved] = useState<{ id: string; firstBuy: string }>();
  const toast = useToast();
  const allowed = useTradingGate();

  async function start() {
    if (!allowed()) return;
    setState("saving");
    try {
      const recurring = await startRecurring(plan.basketId, plan.amount, plan.cadence);
      setSaved({ id: recurring.id, firstBuy: shortDay(recurring.nextRunAt) });
      setState("live");
      toast({ kind: "ok", title: "Recurring buy started", description: title });
    } catch (error) {
      setState("review");
      toast(isNotEligible(error) ? { kind: "err", ...NOT_ELIGIBLE } : { kind: "err", title: "Couldn’t start the recurring buy", description: errorMessage(error) });
    }
  }

  function togglePause() {
    if (!saved) return;
    const pausing = state === "live";
    setState(pausing ? "paused" : "live");
    setRecurringPaused(saved.id, pausing).catch(() => {
      setState(pausing ? "live" : "paused");
      toast({ kind: "err", title: "Couldn’t change the recurring buy", description: "Try again in a moment." });
    });
  }

  return { state, setState, firstBuy: saved?.firstBuy, start, togglePause };
}
