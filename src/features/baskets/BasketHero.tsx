import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Spheres } from "@/components/market/Spheres";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";
import { BasketShareMenu } from "./BasketShareMenu";

type BasketHeroProps = {
  basket: Basket;
};

export function BasketHero({ basket }: BasketHeroProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Spheres items={basket.allocation} size={32} />
        <span className="flex-1" />
        <BasketShareMenu basketId={basket.id} basketName={basket.name} className="max-lg:hidden" />
      </div>
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-page sm:text-page-lg">{basket.name}</h1>
        {basket.tags?.length ? (
          <span className="flex -translate-y-1.5 gap-1.5">
            {basket.tags.map((t) => <Tag key={t.label} tone={t.tone}>{t.label}</Tag>)}
          </span>
        ) : null}
      </div>
      <p className="max-w-140 text-lead text-ink-2">{basket.description}</p>
      <div className="flex items-center gap-2 text-small text-ink-2">
        <Avatar name={basket.curator.name} size="sm" />
        Made by {atHandle(basket.curator.handle)} · {basket.holders.toLocaleString("en-US")} holders · Rebalanced every quarter
      </div>
    </div>
  );
}
