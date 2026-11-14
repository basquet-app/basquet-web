import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { DsCard } from "@/features/share/og/DsCard";
import { formatUsdShort } from "@/lib/format";
import { interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { getGift } from "@/services/gifts";

export const alt = "A gift of a Basquet basket";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a gift link unfurls as: who sent it, the amount as the big number, the basket's stocks. Never the code itself.
export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const gift = await getGift((await params).code).catch(() => undefined);
  const basket = gift ? await getBasket(gift.basketId).catch(() => undefined) : undefined;
  if (!gift || !basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const [logos, fonts] = await Promise.all([stockLogos(basket.allocation.slice(0, 6).map((a) => a.label)), interFonts([600, 700])]);
  return new ImageResponse(
    <DsCard
      pill={gift.from ? { label: `From @${gift.from}`, initial: gift.from } : undefined}
      title={`A gift of ${gift.basketName}`}
      hero={{ value: formatUsdShort(gift.amount), color: OG.lime, suffix: "to claim" }}
      stocks={basket.allocation.map((a, i) => ({ label: a.label, weight: a.weight, logo: logos[i] }))}
      footer="Real stocks, bought for you when you claim it"
    />,
    { ...size, fonts },
  );
}
