import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { Spheres } from "@/components/market/Spheres";
import { ToastButton } from "@/components/toasts/ToastButton";
import { atHandle } from "@/lib/identity";
import type { Basket } from "@/types/basket";

type BasketHeroProps = {
  basket: Basket;
};

export function BasketHero({ basket }: BasketHeroProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Spheres items={basket.allocation} size={44} />
        <span className="flex-1" />
        <ToastButton variant="tertiary" icon="share" aria-label="Share basket" className="max-lg:hidden" toast={{ kind: "ok", title: "Link copied", description: "Share it anywhere. It unfurls as a card." }} />
        <ToastButton variant="tertiary" icon="copy" aria-label="Copy basket" className="max-lg:hidden" toast={{ kind: "ok", title: `Copied ${basket.name}`, description: "Edit it in Build a basket." }} />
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
