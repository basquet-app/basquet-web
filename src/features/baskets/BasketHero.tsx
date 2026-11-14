import type { ReactNode } from "react";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { PersonLink } from "@/components/social/PersonLink";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { HolderCount } from "@/components/market/HolderCount";
import { Spheres } from "@/components/market/Spheres";
import { atHandle } from "@/lib/identity";
import { cn } from "@/lib/cn";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import { BasketShareMenu } from "./BasketShareMenu";
import { isCurated } from "@/lib/curated";
import { BookmarkButton } from "./BookmarkButton";

type BasketHeroProps = {
  basket: Basket;
  /** People you follow who hold it. */
  friends: Person[];
  /** A control at the end of the maker line, e.g. Edit weights for the basket's maker. */
  action?: ReactNode;
};

function BasketTags({ basket, className }: { basket: Basket; className?: string }) {
  if (!basket.tags?.length) return null;
  return (
    <span className={cn("flex gap-1.5", className)}>
      {basket.tags.map((t) => (
        <Tag key={t.label} tone={t.tone}>
          {t.label}
        </Tag>
      ))}
    </span>
  );
}

export function BasketHero({ basket, friends, action }: BasketHeroProps) {
  const updated = basket.weightsUpdatedAt ? new Date(basket.weightsUpdatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : null;
  const stats = basket.holders > 0 || Boolean(updated);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <Spheres items={basket.allocation} size={32} />
        <span className="flex-1" />
        {/* Phones keep the tag up here so the name gets its own line; desktop shows it beside the name. */}
        <BasketTags basket={basket} className="lg:hidden" />
        <span className="flex items-center max-lg:hidden">
          <BookmarkButton basketId={basket.id} basketName={basket.name} />
          <BasketShareMenu basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} />
        </span>
      </div>
      <div className="flex flex-wrap items-baseline gap-3">
        <h1 className="text-page sm:text-page-lg">{basket.name}</h1>
        <BasketTags basket={basket} className="-translate-y-1.5 max-lg:hidden" />
      </div>
      <p className="max-w-140 text-lead text-ink-2">{basket.description}</p>
      <div className="flex items-center justify-between gap-3">
        {/* One line, wrapping only when the maker, holders and update date don't fit. */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-ink-2">
          {/* Curated baskets are Basquet's own, so naming the maker only matters for people's baskets. */}
          {isCurated(basket) ? null : (
            <>
              <PersonLink handle={basket.curator.handle} className="flex items-center gap-2">
                <Avatar name={basket.curator.name} size="sm" />
                Made by {atHandle(basket.curator.handle)}
              </PersonLink>
              {stats ? (
                <span aria-hidden>
                  ·
                </span>
              ) : null}
            </>
          )}
          {/* Holders, then when the maker last changed the weights (nothing rebalances baskets on a schedule). */}
          {stats ? (
            <span className="flex items-center gap-2">
              <HolderCount count={basket.holders} />
              {basket.holders && updated ? <span aria-hidden>·</span> : null}
              {updated ? `Weights updated ${updated}` : null}
            </span>
          ) : null}
        </div>
        {action}
      </div>
      {/* The maker is already named above, so they aren't repeated as a friend who holds it. */}
      <FriendsHolding friends={friends.filter((f) => f.handle !== basket.curator.handle)} />
    </div>
  );
}
