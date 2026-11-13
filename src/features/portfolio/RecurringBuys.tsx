"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { useToast } from "@/components/toasts/useToast";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatUsdShort } from "@/lib/format";
import { setRecurringPaused } from "@/services/client/orders";
import type { Basket } from "@/types/basket";
import type { RecurringBuy } from "@/types/portfolio";
import { RecurringBuyCard } from "./RecurringBuyCard";

type RecurringBuysProps = {
  items: RecurringBuy[];
  baskets: Basket[];
};

export function RecurringBuys({ items, baskets }: RecurringBuysProps) {
  const [paused, setPaused] = useState(() => items.filter((p) => p.paused).map((p) => p.id));
  const toast = useToast();

  function toggle(plan: RecurringBuy, name: string) {
    const isPaused = paused.includes(plan.id);
    setPaused(isPaused ? paused.filter((id) => id !== plan.id) : [...paused, plan.id]);
    setRecurringPaused(plan.id, !isPaused)
      .then(() => toast({ kind: "ok", title: isPaused ? "Recurring buy resumed" : "Recurring buy paused", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` }))
      .catch(() => {
        setPaused(paused);
        toast({ kind: "err", title: "Couldn’t change this recurring buy", description: "Try again in a moment." });
      });
  }

  return (
    <section className="flex flex-col gap-3">
      <SectionHead
        title="Recurring buys"
        action={
          <ButtonLink href="/baskets" variant="ghost" size="sm" icon="plus">
            New
          </ButtonLink>
        }
      />
      {items.length ? null : (
        <EmptyNote
          icon="repeat"
          title="No recurring buys"
          description="Buy a basket every week or month, from $5. Pause or stop any time."
          action={<ButtonLink href="/baskets" variant="tertiary" size="sm">Pick a basket</ButtonLink>}
        />
      )}
      <div className="flex flex-col">
        {items.map((plan) => {
          const basket = baskets.find((b) => b.id === plan.basketId);
          return <RecurringBuyCard key={plan.id} plan={plan} basket={basket} paused={paused.includes(plan.id)} onToggle={() => toggle(plan, basket?.name ?? plan.basketId)} />;
        })}
      </div>
    </section>
  );
}
