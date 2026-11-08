import { TextLink } from "@/components/ui/TextLink";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";
import { SectionHead } from "@/components/data-display/SectionHead";
import { StockRow } from "@/components/market/StockRow";
import { TrendingBaskets } from "@/components/market/TrendingBaskets";
import { DepositButton } from "@/components/wallet/DepositButton";
import type { Basket } from "@/types/basket";
import type { Portfolio, PortfolioPosition } from "@/types/portfolio";
import type { Holding } from "@/types/stock";
import { HomeBaskets } from "./HomeBaskets";

type HomeMobileProps = {
  portfolio: Portfolio;
  positions: (PortfolioPosition & { basket: Basket })[];
  trending: Basket[];
  holdings: Holding[];
};

export function HomeMobile({ portfolio, positions, holdings, trending }: HomeMobileProps) {
  return (
    <div className="flex flex-col gap-5 lg:hidden">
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
      <TrendingBaskets baskets={trending} size="md" />
    </div>
  );
}
