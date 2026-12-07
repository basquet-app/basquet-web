"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { useToast } from "@/components/toasts/useToast";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { formatUsdShort } from "@/lib/format";
import { cancelRecurring, setRecurringPaused } from "@/services/client/orders";
import type { Basket } from "@/types/basket";
import type { RecurringBuy } from "@/types/portfolio";
import { RecurringBuyCard } from "./RecurringBuyCard";

type RecurringBuysProps = {
  items: RecurringBuy[];
  baskets: Basket[];
};

export function RecurringBuys({ items, baskets }: RecurringBuysProps) {
  const [paused, setPaused] = useState(() => items.filter((p) => p.paused).map((p) => p.id));
  const [stopped, setStopped] = useState<string[]>([]);
  const toast = useToast();
  const shown = items.filter((p) => !stopped.includes(p.id));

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

  function stop(plan: RecurringBuy, name: string) {
    setStopped((ids) => [...ids, plan.id]);
    cancelRecurring(plan.id)
      .then(() => toast({ kind: "ok", title: "Recurring buy stopped", description: `${formatUsdShort(plan.amount)} ${plan.cadence} · ${name}` }))
      .catch(() => {
        setStopped((ids) => ids.filter((id) => id !== plan.id));
        toast({ kind: "err", title: "Couldn’t stop this recurring buy", description: "Try again in a moment." });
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
      {shown.length ? null : (
        <EmptyNote
          icon="repeat"
          title="No recurring buys"
          description="Buy a basket every week or month, from $5. Pause or cancel any time."
          action={<ButtonLink href="/baskets" variant="tertiary" size="sm">Pick a basket</ButtonLink>}
        />
      )}
      <div className="flex flex-col">
        {shown.map((plan) => {
          const basket = baskets.find((b) => b.id === plan.basketId);
          return <RecurringBuyCard key={plan.id} plan={plan} basket={basket} paused={paused.includes(plan.id)} onToggle={() => toggle(plan, basket?.name ?? plan.basketId)} onStop={() => stop(plan, basket?.name ?? plan.basketId)} />;
        })}
      </div>
    </section>
  );
}
