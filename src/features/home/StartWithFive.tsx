import { returnPeriod } from "@/lib/return-period";
import { Spheres } from "@/components/market/Spheres";
import { Delta } from "@/components/ui/Delta";
import { BuyButton } from "@/features/trading/BuyButton";
import type { Basket } from "@/types/basket";

const FIRST_BUY = 5;

// An empty portfolio's first step: this week's featured basket, with Buy opening at $5.
export function StartWithFive({ basket }: { basket: Basket }) {
  return (
    <section className="tone-accent flex flex-col gap-4 rounded-lg p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <Spheres items={basket.allocation.slice(0, 4)} size={32} />
        <Delta value={basket.returnPct} size="sm" period={returnPeriod(basket)} />
      </div>
      <div className="flex flex-col gap-1">
        <h2 className="text-title">Start with $5</h2>
        <p className="text-control text-ink-2">
          Your first basket can be {basket.name}: {basket.allocation.length} stocks in one buy, split by weight and gas-free. Buy more, sell or gift it any time.
        </p>
      </div>
      <BuyButton basketId={basket.id} basket={basket} amount={FIRST_BUY} size="lg" className="self-start max-sm:self-stretch">
        Buy {basket.name} for $5
      </BuyButton>
    </section>
  );
}
