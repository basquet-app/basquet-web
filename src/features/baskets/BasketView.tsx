import { notFound } from "next/navigation";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { MobileDock } from "@/components/layout/MobileDock";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { BuyButton } from "@/features/trading/BuyButton";
import { GasFree } from "@/features/trading/GasFree";
import { SellSheetButton } from "@/features/trading/SellSheetButton";
import { BuyPanel } from "@/features/trading/BuyPanel";
import { getBasket, getBasketSeries, getBasketStocks } from "@/services/catalog";
import { getPortfolio } from "@/services/portfolio";
import { friendsHolding, listHolders, listPostsFor } from "@/services/social";
import { BasketFeed } from "./BasketFeed";
import { BasketTabs } from "./BasketTabs";
import { BasketHero } from "./BasketHero";
import { BasketShareMenu } from "./BasketShareMenu";
import { BookmarkButton } from "./BookmarkButton";
import { BasketStocksTable } from "./BasketStocksTable";

type BasketViewProps = {
  params: PageProps<"/baskets/[id]">["params"];
};

export async function BasketView({ params }: BasketViewProps) {
  const basket = await getBasket((await params).id);
  if (!basket) notFound();
  const [stocks, series, portfolio, posts, holders, friends] = await Promise.all([
    getBasketStocks(basket),
    getBasketSeries(basket.id),
    getPortfolio(),
    listPostsFor(basket.id),
    listHolders(basket.id),
    friendsHolding(basket.id),
  ]);
  const held = portfolio.positions.find((p) => p.basketId === basket.id)?.value;
  return (
    <>
      <TopBar
        title={<BackLink href="/baskets">Baskets</BackLink>}
      />
      <AppBar
        left={<BackButton href="/baskets" label="Back to baskets" />}
        right={
          <span className="-mr-3.5 flex items-center">
            <BookmarkButton basketId={basket.id} basketName={basket.name} />
            <BasketShareMenu basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} />
          </span>
        }
      />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-10">
            <BasketHero basket={basket} friends={friends} />
            <PerformanceChart label={`${basket.name} value`} series={series} defaultRange="1Y" height="lg" tipValue priced />
            <BasketTabs
              tabs={[
                { label: "What’s inside", content: <BasketStocksTable basket={basket} stocks={stocks} owned={Boolean(held)} /> },
                { label: "Feed", content: <BasketFeed basketId={basket.id} basketName={basket.name} initialPosts={posts} holders={holders} holderCount={basket.holders} /> },
              ]}
            />
          </div>
        }
        rail={
          <BuyPanel
            basketId={basket.id}
            basketName={basket.name}
            stockCount={basket.allocation.length}
            balance={portfolio.balance}
            held={held ?? 0}
            minAmount={basket.minAmount}
          />
        }
      />
      <MobileDock>
        {/* Sell shows only when you own the basket, beside Buy. */}
        <div className="flex gap-2.5 [&>*]:flex-1">
          {held ? <SellSheetButton basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} held={held} minAmount={basket.minAmount} size="lg" /> : null}
          <BuyButton basketId={basket.id} basket={basket} size="lg">
            Buy
          </BuyButton>
        </div>
        <p className="flex justify-center text-small">
          <GasFree />
        </p>
      </MobileDock>
    </>
  );
}
