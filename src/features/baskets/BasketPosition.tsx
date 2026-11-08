import { Delta } from "@/components/ui/Delta";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import type { PortfolioPosition } from "@/types/portfolio";

type BasketPositionProps = {
  position: PortfolioPosition;
};

// What you hold of this basket, under the buy panel; only shown when you own it.
export function BasketPosition({ position }: BasketPositionProps) {
  return (
    <section aria-label="Your position" className="flex items-center justify-between gap-3 px-2">
      <div className="flex flex-col gap-0.5">
        <span className="text-small text-ink-2">You own</span>
        <span className="text-section font-semibold tabular-nums">
          <PrivateMoney value={position.value} />
        </span>
      </div>
      <div className="flex flex-col items-end gap-0.5">
        <span className="text-small text-ink-2">{position.weight}% of portfolio</span>
        <Delta value={position.returnPct} size="sm" />
      </div>
    </section>
  );
}
