import { Spheres } from "@/components/market/Spheres";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import type { RecurringBuy } from "@/types/portfolio";

type RecurringBuyCardProps = {
  plan: RecurringBuy;
  basket?: Basket;
  paused: boolean;
  onToggle: () => void;
};

export function RecurringBuyCard({ plan, basket, paused, onToggle }: RecurringBuyCardProps) {
  const details = [basket?.name ?? plan.basketId, paused ? "On hold" : `Next ${plan.nextBuy}`, `${formatUsd(plan.amount * plan.buys)} invested`];
  return (
    <div className="glass glass-rim flex items-center gap-3 rounded-lg p-4 sm:px-5">
      {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
      <div className={cn("min-w-0 flex-1", paused && "opacity-60")}>
        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {formatUsdShort(plan.amount)} {plan.cadence}
          </span>
          {paused ? <Tag>Paused</Tag> : null}
        </div>
        <div className="truncate text-small text-ink-2">{details.join(" · ")}</div>
      </div>
      <Button size="sm" variant="tertiary" icon={paused ? "repeat" : undefined} onClick={onToggle}>
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}
