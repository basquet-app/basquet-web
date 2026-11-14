import { HeroCard } from "@/features/share/og/HeroCard";
import { pctHero, returnCaption } from "@/features/share/og/share-copy";
import { isCurated } from "@/lib/curated";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[] };

// The card a basket link unfurls as: its return as the big number, and who made it when a person did.
export function BasketShareImage({ basket, logos }: BasketShareImageProps) {
  const by = isCurated(basket) ? undefined : `Made by ${basket.curator.handle ? `@${basket.curator.handle}` : basket.curator.name}`;
  return (
    <HeroCard
      kicker={by}
      basket={{ name: basket.name, tickers: basket.allocation.map((a) => a.label), logos }}
      hero={{ ...pctHero(basket.returnPct), label: returnCaption(basket) }}
    />
  );
}
