import { ShareCard } from "@/features/share/og/ShareCard";
import { countWord, returnLine } from "@/features/share/og/share-copy";
import { isCurated } from "@/lib/curated";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[] };

// The card a basket link unfurls as: its stocks and weights on the glass card, "Buy <basket>", with the return and the maker underneath.
export function BasketShareImage({ basket, logos }: BasketShareImageProps) {
  const n = basket.allocation.length;
  const maker = isCurated(basket) ? "" : ` · made by ${atHandle(basket.curator.handle) || basket.curator.name}`;
  return (
    <ShareCard
      lead={`${countWord(n)} ${n === 1 ? "stock" : "stocks"}.`}
      accent="One tap."
      sub={`${returnLine(basket)}${maker}`}
      title={basket.name}
      items={basket.allocation.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      cta={`Buy ${basket.name}`}
    />
  );
}
