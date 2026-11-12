import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { LiveTrades } from "@/features/home/LiveTrades";
import { HomeBaskets } from "@/features/home/HomeBaskets";
import { HomeMobile } from "@/features/home/HomeMobile";
import { PortfolioOverview } from "@/features/home/PortfolioOverview";
import { StartWithFive } from "@/features/home/StartWithFive";
import { getBasketsByIds, listBaskets, listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries } from "@/services/portfolio";
import { viewer } from "@/services/session";
import { listLeaders, listLiveTrades } from "@/services/social";

// Home needs your portfolio (empty for guests) before it renders, so it blocks on the server.
export const instant = false;

export default async function HomePage() {
  const [me, portfolio, leaders, series] = await Promise.all([viewer(), getPortfolio(), listLeaders(4), getPortfolioSeries()]);
  const ownedIds = portfolio.positions.map((p) => p.basketId);
  const [baskets, trending, trades, all] = await Promise.all([getBasketsByIds(ownedIds), listTrendingBaskets(3, ownedIds), listLiveTrades(me.handle), listBaskets()]);
  const featured = all.find((b) => b.featured) ?? all[0];
  const starter = featured ? <StartWithFive basket={featured} /> : null;
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  return (
    <>
      <TopBar title={<h1 className="text-title font-medium text-ink-2">Good morning, <span className="text-ink">{me.name.split(" ")[0]}</span></h1>} />
      <HomeMobile portfolio={portfolio} positions={positions} series={series} trending={trending} trades={trades} starter={starter} />
      <TwoColumn
        airy
        className="hidden lg:grid"
        main={
          <div className="flex flex-col gap-10">
            <PortfolioOverview portfolio={portfolio} series={series} />
            {positions.length ? <HomeBaskets positions={positions} /> : starter}
          </div>
        }
        rail={
          <>
            <LiveTrades trades={trades} />
            <LeaderboardPanel leaders={leaders} />
            <TrendingBaskets baskets={trending} />
          </>
        }
      />
    </>
  );
}
