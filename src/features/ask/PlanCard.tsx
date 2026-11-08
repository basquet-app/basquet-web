"use client";

import { useState } from "react";
import { DetailRows } from "@/components/dialogs/DetailRows";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { TextButton } from "@/components/ui/TextButton";
import { Icon } from "@/components/ui/Icon";
import { BuyButton } from "@/features/trading/BuyButton";
import { GasFree } from "@/features/trading/GasFree";
import { formatUsdShort } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import type { Basket } from "@/types/basket";
import type { AskPlan } from "./ask-replies";
import { PlanReviewDialog } from "./PlanReviewDialog";

type PlanCardProps = {
  plan: AskPlan;
  basket: Basket;
};

// A recurring buy Ask drafted because you asked: the full order up front, a review sheet to start it, then a receipt.
export function PlanCard({ plan, basket }: PlanCardProps) {
  const [state, setState] = useState<"draft" | "review" | "saving" | "live" | "paused">("draft");
  const toast = useToast();
  const title = `${formatUsdShort(plan.amount)} ${plan.cadence}`;
  const rows = [
    { label: "Basket", value: basket.name },
    { label: "First buy", value: plan.firstBuy },
    { label: "Pays from", value: "Basquet balance" },
    { label: "Network fee", value: <GasFree /> },
  ];

  async function start() {
    setState("saving");
    await simulateRequest();
    setState("live");
    toast({ kind: "ok", title: "Plan started", description: `${title} into ${basket.name}` });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <span className="min-w-0 flex-1">
          <span className="block text-control font-semibold">{title}</span>
          <span className="block text-small text-ink-2">into {basket.name}</span>
        </span>
      </div>
      {state === "live" || state === "paused" ? (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={state === "live" ? "flex items-center gap-2 text-small font-semibold text-up" : "text-small font-semibold text-ink-2"}>
            {state === "live" ? <Icon name="check" size={16} /> : null}
            {state === "live" ? `Started. First buy ${plan.firstBuy}.` : "Paused. Nothing will be bought."}
          </span>
          <TextButton onClick={() => setState(state === "live" ? "paused" : "live")}>{state === "live" ? "Pause plan" : "Resume plan"}</TextButton>
        </div>
      ) : (
        <>
          <DetailRows rows={rows} />
          <div className="flex gap-2">
            <Button size="sm" onClick={() => setState("review")}>
              Review
            </Button>
            <BuyButton basketId={basket.id} variant="ghost" size="sm">
              Edit
            </BuyButton>
          </div>
        </>
      )}
      <PlanReviewDialog open={state === "review" || state === "saving"} onClose={() => setState("draft")} onConfirm={start} saving={state === "saving"} title={`${title} into ${basket.name}`} rows={rows} />
    </div>
  );
}
