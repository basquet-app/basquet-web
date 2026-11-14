import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { ShareCard } from "@/features/share/og/ShareCard";
import { formatUsdShort } from "@/lib/format";
import { interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { getGift } from "@/services/gifts";

export const alt = "A gift of a Basquet basket";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a gift link unfurls as: who sent it, how much of which basket, with the basket on the glass card and "Claim your gift". Never the code itself.
export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const gift = await getGift((await params).code).catch(() => undefined);
  const basket = gift ? await getBasket(gift.basketId).catch(() => undefined) : undefined;
  if (!gift || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const tickers = basket.allocation.map((a) => a.label);
  const [logos, fonts] = await Promise.all([stockLogos(tickers), interFonts([600, 700])]);
  return new ImageResponse(
    <ShareCard
      lead={gift.from ? `A gift from @${gift.from}.` : "You got a gift."}
      accent={`${formatUsdShort(gift.amount)} of ${gift.basketName}.`}
      sub="Real stocks, bought for you when you claim it"
      title={gift.basketName}
      items={basket.allocation.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      cta="Claim your gift"
    />,
    { ...size, fonts },
  );
}
