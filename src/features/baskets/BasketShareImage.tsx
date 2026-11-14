import { BasketCard } from "@/features/share/og/BasketCard";
import { isCurated } from "@/lib/curated";
import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

// The card a basket link unfurls as: the basket as the headline, its return, and who made it when a person did.
export function BasketShareImage({ basket, logos }: { basket: Basket; logos: (string | undefined)[] }) {
  const maker = isCurated(basket) ? undefined : basket.curator.handle ? `@${basket.curator.handle}` : basket.curator.name;
  return <BasketCard name={basket.name} tickers={basket.allocation.map((a) => a.label)} logos={logos} pct={basket.returnPct} period={returnPeriod(basket)} maker={maker} />;
}
