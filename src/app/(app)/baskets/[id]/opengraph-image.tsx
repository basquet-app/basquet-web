import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { BasketShareImage } from "@/features/baskets/BasketShareImage";
import { imageData, interFonts, stockLogos } from "@/lib/og-assets";
import { getBasket } from "@/services/catalog";
import { avatarFor } from "@/services/media";

export const alt = "A Basquet basket: its stocks and return";
export const size = OG_SIZE;
export const contentType = "image/png";

// The card a basket link unfurls as on X and in messages.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const basket = await getBasket((await params).id).catch(() => undefined);
  if (!basket) return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
  const [logos, avatar, fonts] = await Promise.all([
    stockLogos(basket.allocation.slice(0, 6).map((a) => a.label)),
    imageData(basket.curator.avatar ?? avatarFor(basket.curator.name)),
    interFonts([600, 700]),
  ]);
  return new ImageResponse(<BasketShareImage basket={basket} logos={logos} avatar={avatar} />, { ...size, fonts });
}
