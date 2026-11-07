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
    <div className="group relative -mx-3 flex items-center gap-3 rounded-md px-3 py-2.5 transition-colors hover:bg-glass">
      {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
      <div className={cn("min-w-0 flex-1", paused && "opacity-60")}>
        {/* Fixed line height so the taller Paused tag doesn't push the row down. */}
        <div className="flex h-5.5 items-center gap-2">
          {/* The whole card opens the basket; Pause stays its own button above the link. */}
          <Link href={`/baskets/${plan.basketId}`} className="font-semibold after:absolute after:inset-0 after:rounded-md focus-ring">
            {formatUsdShort(plan.amount)} {plan.cadence}
          </Link>
          {paused ? <Tag>Paused</Tag> : null}
        </div>
        <div className="truncate text-small text-ink-2">{details.join(" · ")}</div>
      </div>
      <Button size="sm" variant={paused ? "primary" : "secondary"} icon={paused ? "play" : "pause"} onClick={onToggle} className="relative z-10 min-w-28">
        {paused ? "Resume" : "Pause"}
      </Button>
    </div>
  );
}
