import { notFound } from "next/navigation";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { getBasket, getBasketStocks } from "@/services/catalog";
import { getPortfolio } from "@/services/portfolio";
import { BuyScreen } from "./BuyScreen";

type BuyViewProps = {
  params: PageProps<"/baskets/[id]/buy">["params"];
};

export async function BuyView({ params }: BuyViewProps) {
  const basket = await getBasket((await params).id);
  if (!basket) notFound();
  const [portfolio, stocks] = await Promise.all([getPortfolio(), getBasketStocks(basket)]);
  const split = stocks.map((s) => ({ ticker: s.ticker, name: s.name, color: s.color, weight: basket.allocation.find((a) => a.label === s.ticker)?.weight ?? 0 }));
  const back = `/baskets/${basket.id}`;
  const backLabel = `Back to ${basket.name}`;
  return (
    <>
      <TopBar
        title={
          <div className="flex items-center gap-3">
            <BackButton href={back} label={backLabel} />
            <h1 className="text-heading">Buy {basket.name}</h1>
          </div>
        }
      />
      <AppBar left={<BackButton href={back} label={backLabel} />} title={`Buy ${basket.name}`} />
      <BuyScreen basketId={basket.id} basketName={basket.name} stockCount={basket.allocation.length} balance={portfolio.balance} minAmount={basket.minAmount} split={split} />
    </>
  );
}
