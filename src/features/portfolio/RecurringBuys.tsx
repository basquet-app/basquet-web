"use client";

import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { useToast } from "@/components/toasts/useToast";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import type { RecurringBuy } from "@/types/portfolio";
import { RecurringBuyCard } from "./RecurringBuyCard";

type RecurringBuysProps = {
  items: RecurringBuy[];
  baskets: Basket[];
};

export function RecurringBuys({ items, baskets }: RecurringBuysProps) {
  const [paused, setPaused] = useState<string[]>([]);
  const toast = useToast();

  function toggle(plan: RecurringBuy, name: string) {
    const isPaused = paused.includes(plan.id);
    setPaused(isPaused ? paused.filter((id) => id !== plan.id) : [...paused, plan.id]);
    toast({ kind: "ok", title: isPaused ? "Recurring buy resumed" : "Recurring buy paused", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` });
  }

  return (
    <section className="flex flex-col gap-3">
      <SectionHead
        title="Recurring buys"
        count={items.length}
        action={
          <ButtonLink href="/baskets" variant="ghost" size="sm" icon="plus">
            New
          </ButtonLink>
        }
      />
      <div className="flex flex-col gap-3">
        {items.map((plan) => {
          const basket = baskets.find((b) => b.id === plan.basketId);
          return <RecurringBuyCard key={plan.id} plan={plan} basket={basket} paused={paused.includes(plan.id)} onToggle={() => toggle(plan, basket?.name ?? plan.basketId)} />;
        })}
      </div>
    </section>
  );
}
