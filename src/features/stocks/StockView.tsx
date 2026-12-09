import { notFound } from "next/navigation";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LiveChange, LiveMoney } from "@/components/market/LiveQuote";
import { StockIcon } from "@/components/market/StockIcon";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { basketsWith, getStock, getStockSeries, listStockPool } from "@/services/catalog";
import { getPortfolio } from "@/services/portfolio";
import { tradesOf } from "@/lib/trade-marks";
import { StockBaskets } from "./StockBaskets";
import { StockStats } from "./StockStats";
import { StockToken } from "./StockToken";

type StockViewProps = { params: PageProps<"/stocks/[ticker]">["params"] };

// One stock: its price and today's move, its price over time with your trades marked, and the baskets that hold it (stocks are
// bought through a basket, like the app).
export async function StockView({ params }: StockViewProps) {
  const ticker = decodeURIComponent((await params).ticker).toUpperCase();
  const stock = await getStock(ticker);
  if (!stock) notFound();
  const [series, holding, portfolio, pool] = await Promise.all([getStockSeries(ticker), basketsWith(ticker), getPortfolio(), listStockPool()]);
  const trades = tradesOf(portfolio.tradeHistory, holding.map((h) => h.basket.id));
  return (
    <>
      <TopBar title={<BackLink href="/baskets">Baskets</BackLink>} />
      <AppBar left={<BackButton href="/baskets" label="Back to baskets" />} />
      <TwoColumn
        mobileRail="last"
        main={
          <div className="flex flex-col gap-10">
            <header className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <StockIcon ticker={stock.ticker} color={stock.color} size={44} />
                <div className="min-w-0">
                  <h1 className="truncate text-title">{stock.name}</h1>
                  <StockToken ticker={stock.ticker} token={stock.token} />
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <LiveMoney ticker={stock.ticker} price={stock.price} change={stock.change} className="text-display" />
                <LiveChange ticker={stock.ticker} price={stock.price} change={stock.change} period="Today" />
              </div>
            </header>
            <PerformanceChart label={`${stock.name} share price`} series={series} defaultRange="1M" height="lg" tipValue trades={trades} last={{ price: stock.price, ticker: stock.ticker }} />
            <StockStats series={series} baskets={holding.length} />
          </div>
        }
        rail={<StockBaskets stock={stock} holding={holding} pool={pool} />}
      />
    </>
  );
}
