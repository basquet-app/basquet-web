import { DsCard } from "@/features/share/og/DsCard";
import { basketHero, RETURN_FOOTER } from "@/features/share/og/share-copy";
import { isCurated } from "@/lib/curated";
import { atHandle } from "@/lib/identity";
import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[]; avatar?: string };

// The card a basket link unfurls as: its name, its return with the period (or its stock count when down), its stocks by weight, and the maker's pill (none on Basquet's own).
export function BasketShareImage({ basket, logos, avatar }: BasketShareImageProps) {
  return (
    <DsCard
      pill={isCurated(basket) ? undefined : { label: atHandle(basket.curator.handle) || basket.curator.name, image: avatar }}
      title={basket.name}
      hero={basketHero(basket.returnPct, basket.allocation.length, returnPeriod(basket))}
      stocks={basket.allocation.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      footer={RETURN_FOOTER}
    />
  );
}
