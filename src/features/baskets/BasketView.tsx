import { notFound } from "next/navigation";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { MobileDock } from "@/components/layout/MobileDock";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { ToastButton } from "@/components/toasts/ToastButton";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GiftButton } from "@/features/gifts/GiftButton";
import { BuyPanel } from "@/features/trading/BuyPanel";
import { getBasket, getBasketSeries, getBasketStocks } from "@/services/catalog";
import { getPortfolio } from "@/services/portfolio";
import { listPostsFor } from "@/services/social";
import { BasketFeed } from "./BasketFeed";
import { BasketTabs } from "./BasketTabs";
import { BasketHero } from "./BasketHero";
import { BasketStocksTable } from "./BasketStocksTable";

type BasketViewProps = {
  params: PageProps<"/baskets/[id]">["params"];
};

export async function BasketView({ params }: BasketViewProps) {
  const basket = await getBasket((await params).id);
  if (!basket) notFound();
  const [stocks, portfolio, posts] = await Promise.all([getBasketStocks(basket), getPortfolio(), listPostsFor(basket.id)]);
  return (
    <>
      <TopBar
        title={<BackLink href="/baskets">Baskets</BackLink>}
      />
      <AppBar
        left={<BackButton href="/baskets" label="Back to baskets" />}
        right={<ToastButton variant="tertiary" icon="share" aria-label="Share basket" toast={{ kind: "ok", title: "Link copied" }} />}
      />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-8">
            <BasketHero basket={basket} />
            <SectionDivider />
            <PerformanceChart label={`${basket.name} value`} series={getBasketSeries(basket)} defaultRange="1Y" height="lg" tipValue priced />
            <SectionDivider />
            <BasketTabs
              tabs={[
                {
                  label: "What’s inside",
                  meta: <span className="text-small text-ink-2">{basket.allocation.length} stocks<span className="max-sm:hidden"> · rebalanced quarterly</span></span>,
                  content: <BasketStocksTable basket={basket} stocks={stocks} />,
                },
                { label: "Feed", content: <BasketFeed basketId={basket.id} basketName={basket.name} initialPosts={posts} /> },
              ]}
            />
          </div>
        }
        rail={<BuyPanel basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={portfolio.balance} minAmount={basket.minAmount} />}
      />
      <MobileDock>
        <div className="flex gap-2.5 [&>*]:flex-1">
          <GiftButton basketId={basket.id} variant="secondary" size="lg">
            Gift
          </GiftButton>
          <ButtonLink href={`/baskets/${basket.id}/buy`} size="lg">
            Buy
          </ButtonLink>
        </div>
      </MobileDock>
    </>
  );
}
