import Link from "next/link";
import { Sparkline } from "@/components/charts/Sparkline";
import { EmptyNote } from "@/components/data-display/EmptyNote";
import { SectionHead } from "@/components/data-display/SectionHead";
import { BasketMark } from "@/components/market/BasketMark";
import { HolderCount } from "@/components/market/HolderCount";
import { Delta } from "@/components/ui/Delta";
import { TextLink } from "@/components/ui/TextLink";
import { trendSamples } from "@/lib/chart";
import { pastPeriod, returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

export const TRENDING_ROWS = 4;

type TrendingBasketsProps = {
  baskets: Basket[];
  size?: "sm" | "md";
};

export function TrendingBaskets({ baskets, size = "sm" }: TrendingBasketsProps) {
  return (
    <section className="market-rail flex flex-col gap-2">
      <SectionHead size={size} title="Trending baskets" action={<TextLink href="/baskets">See all</TextLink>} />
      {baskets.length ? (
        <ul className="@container">
          {baskets.map((b) => (
            <li key={b.id} className="divider-inset-12">
              <Link href={`/baskets/${b.id}`} className="trending-row group rounded-sm transition-colors hover:bg-glass focus-ring">
                <span className="grid size-10 place-content-center">
                  <BasketMark items={b.allocation} />
                </span>
                <span className="min-w-0">
                  <span className="block text-control font-semibold wrap-anywhere">{b.name}</span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-2 text-caption text-ink-2">
                    <span>{b.allocation.length} {b.allocation.length === 1 ? "stock" : "stocks"}</span>
                    <span aria-hidden>·</span>
                    <HolderCount count={b.holders} className="gap-1" />
                  </span>
                </span>
                <span className="trending-chart">
                  {b.spark.length > 1 ? (
                    <Sparkline values={trendSamples(b.spark)} tone={b.returnPct === 0 ? "ink" : b.returnPct > 0 ? "up" : "down"} className="h-7 opacity-85 transition-opacity group-hover:opacity-100" />
                  ) : null}
                </span>
                <span className="flex flex-col items-end gap-1 text-right" title={b.hypothetical ? returnPeriod(b) : undefined}>
                  <Delta value={b.returnPct} size="sm" />
                  <span className="sr-only">{returnPeriod(b)}</span>
                  <span aria-hidden className="text-caption whitespace-nowrap text-ink-2">{pastPeriod(b)}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyNote icon="trend-up" title="Nothing new right now" description="Baskets you don’t own yet show up here as people buy them." />
      )}
    </section>
  );
}
