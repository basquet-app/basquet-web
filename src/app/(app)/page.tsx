import { TopBar } from "@/components/navigation/TopBar";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LeaderboardPanel } from "@/components/social/LeaderboardPanel";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { FriendsMoves } from "@/features/home/FriendsMoves";
import { HomeBaskets } from "@/features/home/HomeBaskets";
import { HomeMobile } from "@/features/home/HomeMobile";
import { PortfolioOverview } from "@/features/home/PortfolioOverview";
import { getBasketsByIds, listTrendingBaskets } from "@/services/catalog";
import { getPortfolio, getPortfolioSeries } from "@/services/portfolio";
import { getCurrentUser } from "@/services/session";
import { listFriendMoves, listLeaders } from "@/services/social";

export default async function HomePage() {
  const [me, portfolio, leaders] = await Promise.all([getCurrentUser(), getPortfolio(), listLeaders(4)]);
  const ownedIds = portfolio.positions.map((p) => p.basketId);
  const [baskets, trending, moves] = await Promise.all([getBasketsByIds(ownedIds), listTrendingBaskets(3, ownedIds), listFriendMoves(me.handle)]);
  const positions = portfolio.positions.flatMap((p) => {
    const basket = baskets.find((b) => b.id === p.basketId);
    return basket ? [{ ...p, basket }] : [];
  });
  return (
    <>
      <TopBar title={<h1 className="text-title font-medium text-ink-2">Good morning, <span className="text-ink">{me.name.split(" ")[0]}</span></h1>} />
      <HomeMobile portfolio={portfolio} positions={positions} series={getPortfolioSeries()} trending={trending} moves={moves} />
      <TwoColumn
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
            <FriendsMoves moves={moves} />
            <LeaderboardPanel leaders={leaders} />
            <TrendingBaskets baskets={trending} />
          </>
        }
      />
    </>
  );
}
