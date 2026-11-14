import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { HeroCard } from "@/features/share/og/HeroCard";
import { formatUsdShort } from "@/lib/format";
import { interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket, getBasketLine } from "@/services/catalog";
import { getGift } from "@/services/gifts";

export const alt = "A gift of a Basquet basket";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a gift link unfurls as: the amount as the big number, the basket and its chart, and "Claim your gift". Never the code itself.
export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const gift = await getGift((await params).code).catch(() => undefined);
  const basket = gift ? await getBasket(gift.basketId).catch(() => undefined) : undefined;
  if (!gift || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const tickers = basket.allocation.map((a) => a.label);
  const [logos, series, fonts] = await Promise.all([stockLogos(tickers.slice(0, 4)), getBasketLine(basket.id, "1Y"), interFonts([600, 700])]);
  return new ImageResponse(
    <HeroCard
      who={gift.from ? { name: gift.from, line: `A gift from @${gift.from}` } : undefined}
      basket={{ name: gift.basketName, tickers, logos }}
      hero={{ value: formatUsdShort(gift.amount), tone: "lime", label: "of real stocks, bought for you when you claim it" }}
      series={series}
      cta="Claim your gift"
    />,
    { ...size, fonts },
  );
}
