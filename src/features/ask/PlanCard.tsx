"use client";

import { useState } from "react";
import { Spheres } from "@/components/market/Spheres";
import { useToast } from "@/components/toasts/useToast";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import { formatUsdShort } from "@/lib/format";
import { simulateRequest } from "@/lib/simulate";
import type { Basket } from "@/types/basket";
import type { AskPlan } from "./ask-replies";

type PlanCardProps = {
  plan: AskPlan;
  basket: Basket;
};

// The recurring buy Ask proposed, ready to confirm in place or adjust on the buy screen.
export function PlanCard({ plan, basket }: PlanCardProps) {
  const [state, setState] = useState<"idle" | "saving" | "done">("idle");
  const toast = useToast();

  async function confirm() {
    setState("saving");
    await simulateRequest();
    setState("done");
    toast({ kind: "ok", title: "Recurring buy set", description: `${formatUsdShort(plan.amount)} ${plan.cadence} into ${basket.name}` });
  }

  return (
    <div className="flex flex-col gap-4 rounded-md bg-glass-2 p-4 shadow-hairline">
      <div className="flex items-center gap-3">
        <Spheres items={basket.allocation.slice(0, 3)} size={28} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-control font-semibold">
            {formatUsdShort(plan.amount)} {plan.cadence}
          </span>
          <span className="block truncate text-small text-ink-2">
            {basket.name} · starts {plan.firstBuy}
          </span>
        </span>
      </div>
      {state === "done" ? (
        <span className="flex items-center gap-2 text-small font-semibold text-up">
          <Icon name="check" size={16} />
          Set. You can pause it any time from Portfolio.
        </span>
      ) : (
        <div className="flex gap-2">
          <Button size="sm" loading={state === "saving"} onClick={confirm}>
            Confirm
          </Button>
          <ButtonLink href={`/baskets/${basket.id}/buy`} variant="ghost" size="sm">
            Edit
          </ButtonLink>
        </div>
      )}
    </div>
  );
}
