import { TopBar } from "@/components/navigation/TopBar";
import { RefreshEvery } from "@/components/session/RefreshEvery";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { LiveTrades } from "@/features/home/LiveTrades";
import { AllBaskets } from "@/features/home/AllBaskets";
import { GuestBlur } from "@/features/home/GuestBlur";
import { HomeGreeting } from "@/features/home/HomeGreeting";
import { HomeBaskets } from "@/features/home/HomeBaskets";
import { HomeMobile } from "@/features/home/HomeMobile";
import { PortfolioOverview } from "@/features/home/PortfolioOverview";
import { StartCard } from "@/features/home/StartCard";
import { startBasket } from "@/lib/start-basket";
import { getBasketsByIds, listBaskets, listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries } from "@/services/portfolio";
import { viewer } from "@/services/session";
import { listLiveTrades } from "@/services/social";

// Home needs your portfolio (empty for guests) before it renders, so it blocks on the server.
export const instant = false;

export default async function HomePage() {
  const [me, portfolio, series] = await Promise.all([viewer(), getPortfolio(), getPortfolioSeries()]);
  const ownedIds = portfolio.positions.map((p) => p.basketId);
  const [baskets, trending, trades, all] = await Promise.all([getBasketsByIds(ownedIds), listTrendingBaskets(3, ownedIds), listLiveTrades(me.handle), listBaskets()]);
  const guest = !me.handle;
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  const start = startBasket(all, positions.length);
  return (
    <>
      <RefreshEvery />
      <TopBar title={<HomeGreeting firstName={guest ? null : (me.name.split(" ")[0] ?? me.name)} />} />
      <HomeMobile portfolio={portfolio} positions={positions} series={series} trending={trending} trades={trades} all={all} guest={guest} start={start} />
      <TwoColumn
        airy
        className="hidden lg:grid"
        main={
          <div className="flex flex-col gap-10">
            <GuestBlur guest={guest}>
              <PortfolioOverview portfolio={portfolio} series={series} />
            </GuestBlur>
            {start ? <StartCard basket={start} guest={guest} /> : null}
            {positions.length ? <HomeBaskets positions={positions} /> : <AllBaskets baskets={all} />}
          </div>
        }
        rail={
          <>
            <LiveTrades trades={trades} />
            <TrendingBaskets baskets={trending} />
          </>
        }
      />
    </>
  );
}
