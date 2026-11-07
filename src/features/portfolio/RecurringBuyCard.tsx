import Link from "next/link";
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
    <div className="group glass glass-rim flex items-center gap-3 rounded-lg p-4 transition-colors hover:bg-glass-2 sm:px-5">
      {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
      <div className={cn("min-w-0 flex-1", paused && "opacity-60")}>
        <div className="flex items-center gap-2">
          {/* The whole card opens the basket; Pause stays its own button above the link. */}
          <Link href={`/baskets/${plan.basketId}`} className="font-semibold after:absolute after:inset-0 after:rounded-lg focus-ring">
            {formatUsdShort(plan.amount)} {plan.cadence}
          </Link>
          {paused ? <Tag>Paused</Tag> : null}
        </div>
        <div className="truncate text-small text-ink-2">{details.join(" · ")}</div>
      </div>
      <Button size="sm" variant="tertiary" icon={paused ? "repeat" : undefined} onClick={onToggle} className="relative z-10">
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}
