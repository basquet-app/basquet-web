import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { HolderCount } from "@/components/market/HolderCount";
import { BasketMark } from "@/components/market/BasketMark";
import { BuyButton } from "@/features/trading/BuyButton";
import { Delta } from "@/components/ui/Delta";
import { makerHandle } from "@/lib/curated";
import { pastPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

type BasketListRowProps = {
  basket: Basket;
};

// One open row on the Baskets page. The name link covers the row; Buy is a separate target above it.
export function BasketListRow({ basket }: BasketListRowProps) {
  return (
    <li className="group relative divider-inset-18">
      <div className="my-1 grid grid-cols-fill-auto items-center gap-4 rounded-sm px-3 py-2 transition-colors group-hover:bg-glass sm:grid-cols-basket-list sm:gap-3 sm:py-2.5 @min-[740px]:gap-6">
        <span className="flex min-w-0 items-center gap-3">
          <BasketMark items={basket.allocation} />
          <span className="min-w-0">
            <Link href={`/baskets/${basket.id}`} className="block font-semibold wrap-anywhere sm:text-lead after:absolute after:inset-0 after:rounded-md focus-ring">
              {basket.name}
            </Link>
            {/* Tags lead the second line, so every name sits on the same line. */}
            <span className="block text-small text-ink-2 wrap-anywhere">
              {basket.tags?.map((t) => (
                <span key={t.label}>
                  <span className="font-medium">{t.label}</span> ·{" "}
                </span>
              ))}
              {makerHandle(basket) ? `${makerHandle(basket)} · ` : ""}{basket.allocation.length} stocks
            </span>
          </span>
        </span>
        <span className="flex justify-end text-small text-ink-2 max-sm:hidden">
          <HolderCount count={basket.holders} />
        </span>
        <Sparkline values={basket.spark} tone={basket.returnPct >= 0 ? "up" : "down"} className="h-9 max-sm:hidden" />
        {/* Each basket's history starts on a different day, so the window sits under its return. */}
        <span className="flex flex-col items-end">
          <Delta value={basket.returnPct} size="sm" />
          <span className="text-caption text-ink-3">{pastPeriod(basket)}</span>
        </span>
        <span className="relative z-10 flex justify-end max-sm:hidden">
          <BuyButton basketId={basket.id} variant="tertiary" size="sm">
            Buy
          </BuyButton>
        </span>
      </div>
    </li>
  );
}
