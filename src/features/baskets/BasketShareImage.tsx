import { HeroCard } from "@/features/share/og/HeroCard";
import { pctHero, returnCaption } from "@/features/share/og/share-copy";
import { isCurated } from "@/lib/curated";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[]; maker?: string; series: number[] };

// The card a basket link unfurls as: its return as the big number over its chart, and who made it when a person did.
export function BasketShareImage({ basket, logos, maker, series }: BasketShareImageProps) {
  const by = isCurated(basket) ? undefined : { name: basket.curator.name, avatar: maker, line: basket.curator.handle ? `Made by @${basket.curator.handle}` : `Made by ${basket.curator.name}` };
  return (
    <HeroCard
      who={by}
      basket={{ name: basket.name, tickers: basket.allocation.map((a) => a.label), logos }}
      hero={{ ...pctHero(basket.returnPct), label: returnCaption(basket) }}
      series={series}
      cta={`Buy ${basket.name}`}
    />
  );
}
