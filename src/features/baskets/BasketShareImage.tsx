import { FlowCard } from "@/features/share/og/FlowCard";
import { countWord, returnLine } from "@/features/share/og/share-copy";
import { isCurated } from "@/lib/curated";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[] };

// The card a basket link unfurls as: its stocks flowing into "Buy <basket>", with the return and the maker underneath.
export function BasketShareImage({ basket, logos }: BasketShareImageProps) {
  const n = basket.allocation.length;
  const maker = isCurated(basket) ? "" : ` · made by ${atHandle(basket.curator.handle) || basket.curator.name}`;
  return (
    <FlowCard
      lead={`${countWord(n)} ${n === 1 ? "stock" : "stocks"}.`}
      accent="One tap."
      sub={`${returnLine(basket)}${maker}`}
      items={basket.allocation.map((a, i) => ({ label: a.label, logo: logos[i] }))}
      cta={{ label: `Buy ${basket.name}`, logos }}
    />
  );
}
