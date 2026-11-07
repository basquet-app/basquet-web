import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { HomeBaskets } from "@/features/home/HomeBaskets";
import { HomeMobile } from "@/features/home/HomeMobile";
import { PortfolioOverview } from "@/features/home/PortfolioOverview";
import { getBasketsByIds, listTrendingBaskets } from "@/services/catalog";
import { getHoldings, getPortfolio, getPortfolioSeries } from "@/services/portfolio";
import { getCurrentUser } from "@/services/session";
import { listLeaders } from "@/services/social";

export default async function HomePage() {
  const [me, portfolio, leaders, holdings] = await Promise.all([getCurrentUser(), getPortfolio(), listLeaders(4), getHoldings()]);
  const ownedIds = portfolio.positions.map((p) => p.basketId);
  const [baskets, trending] = await Promise.all([getBasketsByIds(ownedIds), listTrendingBaskets(3, ownedIds)]);
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  return (
    <>
      <TopBar title={<h1 className="text-title font-medium text-ink-2">Good morning, <span className="text-ink">{me.name.split(" ")[0]}</span></h1>} action={null} />
      <HomeMobile me={me} portfolio={portfolio} positions={positions} holdings={holdings} trending={trending} />
      <TwoColumn
        railWidth="xs"
        airy
        className="hidden lg:grid"
        main={
          <div className="flex flex-col gap-10">
            <PortfolioOverview portfolio={portfolio} series={getPortfolioSeries()} />
            <HomeBaskets positions={positions} />
          </div>
        }
        rail={
          <>
            <LeaderboardPanel leaders={leaders} />
            <TrendingBaskets baskets={trending} />
          </>
        }
      />
    </>
  );
}
