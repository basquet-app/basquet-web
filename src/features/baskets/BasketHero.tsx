import type { ReactNode } from "react";
import { FriendsHolding } from "@/components/social/FriendsHolding";
import { PersonLink } from "@/components/social/PersonLink";
import { Avatar } from "@/components/ui/Avatar";
import { Tag } from "@/components/ui/Tag";
import { HolderCount } from "@/components/market/HolderCount";
import { BasketFan } from "@/components/market/BasketMark";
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
    <span className={cn("flex flex-wrap gap-1.5", className)}>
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
  return (
    <div className="basket-hero">
      <BasketFan items={basket.allocation} />
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex flex-wrap items-center gap-3 lg:h-0">
          <span aria-hidden className="h-17 w-22 lg:hidden" />
          {/* Phones keep the tag up here so the name gets its own line; desktop shows it beside the name. */}
          <BasketTags basket={basket} className="lg:hidden" />
          <span className="absolute right-0 top-0 flex items-center max-lg:hidden">
            <BookmarkButton basketId={basket.id} basketName={basket.name} />
            <BasketShareMenu basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} />
          </span>
        </div>
        <div className="flex flex-wrap items-baseline gap-3 lg:pr-24">
          <h1 className="text-page wrap-anywhere sm:text-[40px] sm:leading-[1.1]">{basket.name}</h1>
          <BasketTags basket={basket} className="max-lg:hidden" />
        </div>
        <p className="max-w-140 text-lead text-balance text-ink-2">{basket.description}</p>
        <div className="flex items-center justify-between gap-3">
          {/* One line, wrapping only when the maker, holders and update date don't fit. */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-ink-2">
            {/* Curated baskets are Basquet's own, so naming the maker only matters for people's baskets. */}
            {isCurated(basket) ? null : (
              <>
                <PersonLink handle={basket.curator.handle} className="flex items-center gap-2">
                  <Avatar name={basket.curator.name} src={basket.curator.avatar} size="sm" />
                  Made by {atHandle(basket.curator.handle)}
                </PersonLink>
                <span aria-hidden>·</span>
              </>
            )}
            {/* Holders, then when the maker last changed the weights (nothing rebalances baskets on a schedule). */}
            {/* A 0 reads as nobody trusts it, so the count only shows once someone holds the basket. */}
            <span className="flex items-center gap-2">
              {basket.holders > 0 ? <HolderCount count={basket.holders} /> : null}
              {basket.holders > 0 && updated ? <span aria-hidden>·</span> : null}
              {updated ? `Weights updated ${updated}` : null}
            </span>
          </div>
          {action}
        </div>
        {/* The maker is already named above, so they aren't repeated as a friend who holds it. */}
        <FriendsHolding friends={friends.filter((f) => f.handle !== basket.curator.handle)} />
      </div>
    </div>
  );
}
