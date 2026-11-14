import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/constants/og-theme";
import { TextShareImage } from "@/features/share/TextShareImage";
import { formatUsdShort } from "@/lib/format";
import { getGift } from "@/services/gifts";

export const alt = "A gift of a Basquet basket";
export const size = OG_SIZE;
export const contentType = "image/png";

// What a gift link unfurls as in messages: who sent it, how much and which basket. Never the code itself.
export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const gift = await getGift((await params).code).catch(() => undefined);
  const title = gift ? `${formatUsdShort(gift.amount)} of ${gift.basketName}` : "A basket, on someone else";
  const kicker = gift ? `A gift from @${gift.from}` : "You've got a gift";
  return new ImageResponse(<TextShareImage kicker={kicker} title={title} detail="Claim it free on app.basquet.trade" />, size);
}
