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
  const stats = [
    { label: "Next buy", value: paused ? "On hold" : plan.nextBuy },
    { label: "Buys so far", value: String(plan.buys) },
    { label: "Invested", value: formatUsd(plan.amount * plan.buys) },
  ];
  return (
    <div className="glass glass-rim rounded-lg p-4 sm:p-5">
      <div className="flex items-center gap-3">
        {basket ? <Spheres items={basket.allocation.slice(0, 3)} size={32} /> : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="text-lead font-semibold">
              {formatUsdShort(plan.amount)} {plan.cadence}
            </span>
            {paused ? <Tag>Paused</Tag> : null}
          </div>
          <div className="truncate text-small text-ink-2">{basket?.name ?? plan.basketId}</div>
        </div>
        <Button size="sm" variant="tertiary" icon={paused ? "repeat" : undefined} onClick={onToggle}>
          {paused ? "Resume" : "Pause"}
        </Button>
      </div>
      <dl className={cn("mt-4 grid grid-cols-3 divide-x divide-line border-t border-line pt-3", paused && "opacity-60")}>
        {stats.map((s) => (
          <div key={s.label} className="px-3 first:pl-0">
            <dt className="text-caption text-ink-2">{s.label}</dt>
            <dd className="text-control font-semibold tabular-nums sm:text-body">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
