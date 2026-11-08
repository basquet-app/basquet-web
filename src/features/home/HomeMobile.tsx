import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/Avatar";
import { TextLink } from "@/components/ui/TextLink";
import { AppBar } from "@/components/navigation/AppBar";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { SectionHead } from "@/components/data-display/SectionHead";
import { StockRow } from "@/components/market/StockRow";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { NotificationsMenu } from "@/components/notifications/NotificationsMenu";
import { SearchButton } from "@/components/navigation/SearchButton";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
import type { Holding } from "@/types/stock";
import { HomeBaskets } from "./HomeBaskets";

type HomeMobileProps = {
  me: Person;
  portfolio: Portfolio;
  positions: (PortfolioPosition & { basket: Basket })[];
  trending: Basket[];
  holdings: Holding[];
};

export function HomeMobile({ me, portfolio, positions, holdings, trending }: HomeMobileProps) {
  return (
    <div className="flex flex-col gap-5 lg:hidden">
      <AppBar
        left={
          <Link href="/" className="rounded-sm focus-ring">
            <Logo size="md" />
          </Link>
        }
        right={
          <div className="flex items-center gap-2">
            <SearchButton />
            <NotificationsMenu variant="ghost" />
            <Link href="/menu" aria-label="Menu" className="rounded-full focus-ring">
              <Avatar name={me.name} />
            </Link>
          </div>
        }
      />
      <div className="flex flex-col items-start gap-4">
        <PortfolioHeader value={portfolio.value} change={portfolio.change} changePct={portfolio.changePct} />
        <DepositButton size="sm" />
      </div>
      <HomeBaskets positions={positions} />
      <section className="flex flex-col gap-2">
        <SectionHead title="Holdings" action={<TextLink href="/portfolio">See all</TextLink>} />
        <div className="-mx-4 flex flex-col">
          {holdings.slice(0, 2).map((h) => (
            <StockRow key={h.ticker} {...h} meta={`${h.shares} shares`} />
          ))}
        </div>
      </section>
      <TrendingBaskets baskets={trending} />
    </div>
  );
}
