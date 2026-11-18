import { notFound } from "next/navigation";
import { PerformanceChart } from "@/components/charts/PerformanceChart";
import { SectionHead } from "@/components/data-display/SectionHead";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { LiveChange, LiveMoney } from "@/components/market/LiveQuote";
import { StockIcon } from "@/components/market/StockIcon";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { BasketListRow } from "@/features/baskets/BasketListRow";
import { BuildBasketButton } from "@/features/builder/BuildBasketButton";
import { basketsWith, getStock, getStockSeries, listStockPool } from "@/services/catalog";
import { getPortfolio } from "@/services/portfolio";

type StockViewProps = { params: PageProps<"/stocks/[ticker]">["params"] };

// One stock: its price and today's move, its price over time with your trades marked, and the baskets that hold it (stocks are
// bought through a basket, like the app).
export async function StockView({ params }: StockViewProps) {
  const ticker = decodeURIComponent((await params).ticker).toUpperCase();
  const stock = await getStock(ticker);
  if (!stock) notFound();
  const [series, holding, portfolio, pool] = await Promise.all([getStockSeries(ticker), basketsWith(ticker), getPortfolio(), listStockPool()]);
  const held = new Set(holding.map((h) => h.basket.id));
  const trades = portfolio.positions.filter((p) => held.has(p.basketId)).flatMap((p) => p.trades);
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
                  <p className="text-small font-semibold tracking-ticker text-ink-3">{stock.ticker}</p>
                </div>
              </div>
              <div className="flex items-baseline gap-3">
                <LiveMoney ticker={stock.ticker} price={stock.price} change={stock.change} className="text-display" />
                <LiveChange ticker={stock.ticker} price={stock.price} change={stock.change} period="Today" />
              </div>
            </header>
            <PerformanceChart label={`${stock.name} share price`} series={series} defaultRange="1M" height="lg" tipValue trades={trades} />
            <section className="flex flex-col gap-3">
              <SectionHead title={holding.length ? `In ${holding.length} ${holding.length === 1 ? "basket" : "baskets"}` : "Not in a basket yet"} />
              {holding.length ? (
                <ul className="-mx-3 flex flex-col">
                  {holding.map(({ basket }) => (
                    <BasketListRow key={basket.id} basket={basket} />
                  ))}
                </ul>
              ) : (
                <p className="text-small text-ink-2">{`Build a basket with ${stock.ticker} to buy it.`}</p>
              )}
            </section>
          </div>
        }
        rail={
          <section className="glass glass-rim flex flex-col gap-3 rounded-lg p-5 sm:p-6">
            <h2 className="text-section">Buy {stock.ticker} in a basket</h2>
            <p className="text-small text-ink-2">Stocks are bought through baskets. Pick one that holds {stock.ticker}, or build your own with it.</p>
            <BuildBasketButton pool={pool} />
          </section>
        }
      />
    </>
  );
}
