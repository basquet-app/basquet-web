import { returnLabel } from "@/lib/return-period";
import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Backdrop } from "@/components/brand/Backdrop";
import { Delta } from "@/components/ui/Delta";
import { Spheres } from "@/components/market/Spheres";
import { Tag } from "@/components/ui/Tag";
import { Sparkline } from "@/components/charts/Sparkline";
import { cn } from "@/lib/cn";
import { makerHandle } from "@/lib/curated";
import type { Basket } from "@/types/basket";

type BasketCardProps = {
  basket: Basket;
  showDescription?: boolean;
  className?: string;
};

export function BasketCard({ basket, showDescription = true, className }: BasketCardProps) {
  const top = basket.allocation.slice(0, 4);
  const extra = basket.allocation.length - top.length;
  return (
    <Link
      href={`/baskets/${basket.id}`}
      className={cn(
        "relative isolate flex h-full w-full min-w-0 flex-col overflow-hidden rounded-lg p-5 text-ink transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 focus-ring",
        basket.featured ? "tone-accent" : "glass glass-rim",
        className,
      )}
    >
      {basket.featured ? null : <Backdrop className="opacity-60" />}
      <div className="flex flex-1 flex-col gap-3">
        <div className="flex min-h-8 items-center justify-between gap-3">
          <div className="flex items-center">
            <Spheres items={top} size={32} />
            {extra > 0 ? <span className="ml-2 self-center text-caption font-semibold text-ink-2">+{extra}</span> : null}
          </div>
          <div className="flex flex-wrap justify-end gap-1">
            {basket.tags?.map((t) => <Tag key={t.label} tone={t.tone}>{t.label}</Tag>)}
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <h3 className="text-title text-balance">{basket.name}</h3>
          {showDescription ? <p className="line-clamp-2 min-h-two-lines text-control text-ink-2">{basket.description}</p> : null}
        </div>
        <Sparkline values={basket.spark} tone={basket.returnPct >= 0 ? "up" : "down"} className="h-10" />
        <div className="mt-auto flex items-end justify-between gap-3 pt-1">
          <div className="flex flex-col gap-0.5">
            <span className="text-caption text-ink-2">{returnLabel(basket)}</span>
            <Delta value={basket.returnPct} size="lg" />
          </div>
          <span className="flex flex-col items-end gap-0.5 text-small text-ink-2">
            {makerHandle(basket) ? (
              <span className="flex items-center gap-2">
                <Avatar name={basket.curator.name} size="xs" />
                {makerHandle(basket)}
              </span>
            ) : null}
            <span className="text-caption">{basket.allocation.length} stocks</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
