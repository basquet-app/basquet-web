import { Delta } from "@/components/ui/Delta";
import { PrivateMoney } from "@/components/wallet/PrivateMoney";
import type { PortfolioPosition } from "@/types/portfolio";

type BasketPositionProps = {
  position: PortfolioPosition;
};

// Slim "You own" row at the top of the buy panel; only shown when you hold the basket.
export function BasketPosition({ position }: BasketPositionProps) {
  return (
    <div aria-label="Your position" className="mb-4 flex items-center justify-between gap-3 border-b border-line px-1 pb-4">
      <span className="text-small text-ink-2">You own</span>
      <span className="flex items-baseline gap-2">
        <span className="font-semibold tabular-nums">
          <PrivateMoney value={position.value} />
        </span>
        <Delta value={position.returnPct} size="sm" />
      </span>
    </div>
  );
}
