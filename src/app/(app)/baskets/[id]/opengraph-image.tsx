import { ImageResponse } from "next/og";
import { OG, OG_SIZE } from "@/constants/og-theme";
import { BasketShareImage } from "@/features/baskets/BasketShareImage";
import { getBasket } from "@/services/catalog";

export const alt = "A Basquet basket: its stocks and return";
export const size = OG_SIZE;
export const contentType = "image/png";

// The card a basket link unfurls as on X and in messages.
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const basket = await getBasket((await params).id).catch(() => undefined);
  return new ImageResponse(basket ? <BasketShareImage basket={basket} /> : <div style={{ width: "100%", height: "100%", display: "flex", background: OG.canvas }} />, size);
}
