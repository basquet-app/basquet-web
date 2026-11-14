import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { GiftCard } from "@/features/share/og/GiftCard";
import { formatUsdShort } from "@/lib/format";
import { interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { getGift } from "@/services/gifts";

export const alt = "A gift of a Basquet basket";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a gift link unfurls as: who sent it, the amount, and the basket. Never the code itself.
export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const gift = await getGift((await params).code).catch(() => undefined);
  const basket = gift ? await getBasket(gift.basketId).catch(() => undefined) : undefined;
  if (!gift || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const tickers = basket.allocation.map((a) => a.label);
  const [logos, fonts] = await Promise.all([stockLogos(tickers.slice(0, 3)), interFonts([600, 700])]);
  return new ImageResponse(<GiftCard from={gift.from} amount={formatUsdShort(gift.amount)} basketName={gift.basketName} tickers={tickers} logos={logos} />, { ...size, fonts });
}
